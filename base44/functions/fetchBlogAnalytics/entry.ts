import { createClientFromRequest } from 'npm:@base44/sdk@0.8.44';

export default async function (req) {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });
    if (user.role !== 'admin') return Response.json({ error: 'Forbidden' }, { status: 403 });

    const payload = await req.json().catch(() => ({}));
    const requestedPropertyId =
      typeof payload.propertyId === 'string' && /^\d+$/.test(payload.propertyId)
        ? payload.propertyId
        : null;

    const { accessToken } = await base44.asServiceRole.connectors.getConnection('google_analytics');

    // List the GA4 properties this account can access
    const summariesRes = await fetch(
      'https://analyticsadmin.googleapis.com/v1beta/accountSummaries?pageSize=200',
      { headers: { Authorization: `Bearer ${accessToken}` } }
    );
    const summaries = await summariesRes.json();
    if (!summariesRes.ok) {
      return Response.json(
        { error: summaries.error?.message || 'Could not list Google Analytics properties' },
        { status: 502 }
      );
    }
    const properties = (summaries.accountSummaries || []).flatMap((account) =>
      (account.propertySummaries || []).map((p) => ({
        id: (p.property || '').replace('properties/', ''),
        displayName: p.displayName,
        account: account.displayName,
      }))
    );

    const propertyId = requestedPropertyId || properties[0]?.id;
    if (!propertyId) {
      return Response.json({ properties: [], propertyId: null });
    }

    const dayString = (daysAgo) => {
      const d = new Date();
      d.setDate(d.getDate() - daysAgo);
      return d.toISOString().slice(0, 10);
    };
    const dateRange = { startDate: dayString(27), endDate: dayString(0) };

    const runReport = async (body) => {
      const res = await fetch(
        `https://analyticsdata.googleapis.com/v1beta/properties/${propertyId}:runReport`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(body),
        }
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data.error?.message || 'Google Analytics report failed');
      return data;
    };

    const [dailyReport, pagesReport, sourcesReport, countriesReport] = await Promise.all([
      runReport({
        dateRanges: [dateRange],
        dimensions: [{ name: 'date' }],
        metrics: [{ name: 'sessions' }, { name: 'totalUsers' }, { name: 'screenPageViews' }],
        orderBys: [{ dimension: { dimensionName: 'date' } }],
        limit: 31,
      }),
      runReport({
        dateRanges: [dateRange],
        dimensions: [{ name: 'pagePath' }],
        metrics: [{ name: 'screenPageViews' }],
        dimensionFilter: {
          filter: {
            fieldName: 'pagePath',
            stringFilter: { matchType: 'CONTAINS', value: '/blog' },
          },
        },
        orderBys: [{ metric: { metricName: 'screenPageViews' }, desc: true }],
        limit: 10,
      }),
      runReport({
        dateRanges: [dateRange],
        dimensions: [{ name: 'sessionDefaultChannelGroup' }],
        metrics: [{ name: 'sessions' }],
        orderBys: [{ metric: { metricName: 'sessions' }, desc: true }],
        limit: 8,
      }),
      runReport({
        dateRanges: [dateRange],
        dimensions: [{ name: 'country' }],
        metrics: [{ name: 'sessions' }],
        orderBys: [{ metric: { metricName: 'sessions' }, desc: true }],
        limit: 5,
      }),
    ]);

    const rows = (report) => report.rows || [];
    const num = (v) => parseInt(v, 10) || 0;

    const daily = rows(dailyReport).map((r) => ({
      date: r.dimensionValues[0].value,
      sessions: num(r.metricValues[0].value),
      users: num(r.metricValues[1].value),
      pageviews: num(r.metricValues[2].value),
    }));

    const summary = daily.reduce(
      (acc, d) => ({
        sessions: acc.sessions + d.sessions,
        users: acc.users + d.users,
        pageviews: acc.pageviews + d.pageviews,
      }),
      { sessions: 0, users: 0, pageviews: 0 }
    );

    return Response.json({
      properties,
      propertyId,
      summary,
      daily,
      topPages: rows(pagesReport).map((r) => ({
        path: r.dimensionValues[0].value,
        views: num(r.metricValues[0].value),
      })),
      sources: rows(sourcesReport).map((r) => ({
        name: r.dimensionValues[0].value,
        sessions: num(r.metricValues[0].value),
      })),
      countries: rows(countriesReport).map((r) => ({
        name: r.dimensionValues[0].value,
        sessions: num(r.metricValues[0].value),
      })),
    });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}