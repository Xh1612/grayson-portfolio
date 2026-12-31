export default function Experience() {
  return (<>
<section id="course">
<div className="ph xh">
<h2>Experience</h2>
<p className="q">SELECT * FROM experience ORDER BY started_at DESC</p>
<p className="q n">4 rows</p>
</div>
<article className="job">
<p className="when">2026 to <b>now</b>
<br />Coursework</p>
<div className="what">
<h3>Hương Quê Việt</h3>
<p className="role">Web developer, project in development</p>
<p className="desc">A Vietnamese food ordering site built with ASP.NET Core MVC, Entity Framework Core and SQL Server.</p>
<div className="pts">
<div>
<h4>Role-based access</h4>
<p>Admin, staff, shipper and customer roles with ASP.NET Core Identity.</p>
</div>
<div>
<h4>Local checkout</h4>
<p>Delivery fees by province and district, with COD, bank transfer, VNPay and MoMo in scope.</p>
</div>
<div>
<h4>Realtime order status</h4>
<p>Planned with SignalR.</p>
</div>
<div>
<h4>Admin tools</h4>
<p>Category, user and product management, image upload and statistics.</p>
</div>
</div>
<div className="chips">
<span>C#</span>
<span>ASP.NET Core MVC</span>
<span>EF Core</span>
<span>SQL Server</span>
<span>Identity</span>
<span>Scrum</span>
</div>
</div>
</article>
<article className="job">
<p className="when">Jun 2026<br />Coursework</p>
<div className="what">
<h3>Software architecture reports</h3>
<p className="role">Written coursework</p>
<p className="desc">Two reports in Vietnamese on architectural styles.</p>
<div className="pts">
<div>
<h4>Data-centered architecture</h4>
<p>DIKW, repository, blackboard and hypertext styles with case studies.</p>
</div>
<div>
<h4>Call-and-return architecture</h4>
<p>Coupling and cohesion, virtual tables, Linux kernel cases and anti-patterns.</p>
</div>
</div>
<div className="chips">
<span>Architecture</span>
<span>Documentation</span>
</div>
</div>
</article>
<article className="job">
<p className="when">May 2026<br />Final project</p>
<div className="what">
<h3>Small business network design</h3>
<p className="role">Computer networks coursework</p>
<p className="desc">A three-tier Cisco network for a small business.</p>
<div className="pts">
<div>
<h4>Three-tier design</h4>
<p>Core, distribution and access layers with 5 VLANs.</p>
</div>
<div>
<h4>IP planning</h4>
<p>An IP planning spreadsheet for the network.</p>
</div>
<div>
<h4>Build guides</h4>
<p>Packet Tracer and VPN configuration guides.</p>
</div>
<div>
<h4>Report and slides</h4>
<p>A 30-page report and a presentation deck.</p>
</div>
</div>
<div className="chips">
<span>Cisco</span>
<span>VLAN</span>
<span>VPN</span>
<span>Packet Tracer</span>
</div>
</div>
</article>
<article className="job">
<p className="when">2026<br />Team work</p>
<div className="what">
<h3>ASP.NET Core group exercises</h3>
<p className="role">Group coursework</p>
<p className="desc">Web API and MVC exercises built as a team.</p>
<div className="pts">
<div>
<h4>NIIEPay banking API</h4>
<p>Accounts, transfers, transaction history and term savings, shown in Swagger.</p>
</div>
<div>
<h4>Product and order system</h4>
<p>Transactional order creation, advanced search and revenue statistics.</p>
</div>
</div>
<div className="chips">
<span>C#</span>
<span>ASP.NET Core</span>
<span>Swagger</span>
<span>LINQ</span>
</div>
</div>
</article>
<p className="q emp">SELECT * FROM employment; returns 0 rows. Yours could be the first.</p>
</section>
  </>)
}
