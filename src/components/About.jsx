import { ME } from '../data/me'

export default function About() {
  return (<>
<section id="about">
<div className="abx">
<div className="portrait">
{ME.photo ? <img src={ME.photo} alt="Grayson Hex" /> : <>
<svg viewBox="0 0 300 360" aria-hidden="true">
<circle cx="150" cy="110" r="64"/>
<path d="M30 360c0-96 52-160 120-160s120 64 120 160Z"/>
</svg>
<span>Add your photo</span>
</>}
</div>
<div className="abt">
<h2>About</h2>
<p>I’m a software engineering student focused on the back end. I build web apps and APIs in C# with ASP.NET Core MVC and Web API, keep data in SQL Server through Entity Framework Core, and use ASP.NET Core Identity for sign-in and roles.</p>
<p>I also design networks with Cisco three-tier architecture, VLANs and VPNs, write architecture documentation and work in GitHub. I’m looking for an internship or junior role where I can contribute and keep learning.</p>
<dl className="sktab">
<div>
<dt>Languages</dt>
<dd>C#, SQL</dd>
</div>
<div>
<dt>Backend</dt>
<dd>ASP.NET Core MVC, Web API, Identity</dd>
</div>
<div>
<dt>Data</dt>
<dd>SQL Server, Entity Framework Core, LINQ</dd>
</div>
<div>
<dt>Networking</dt>
<dd>Cisco, VLAN, IP planning, VPN</dd>
</div>
<div>
<dt>Tools</dt>
<dd>Visual Studio 2022, GitHub, Swagger, Postman</dd>
</div>
</dl>
<a className="cvb cv" href={ME.cv} target="_blank" rel="noopener">Read the CV ↗</a>
</div>
</div>
</section>
  </>)
}
