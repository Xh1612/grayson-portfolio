const TEXT = 'C#  ✦  ASP.NET Core  ✦  SQL Server  ✦  Cisco  ✦  VPN  ✦  Swagger  ✦  Scrum  ✦  '.repeat(2)

export default function Marquee() {
  return<div className="mq" aria-hidden="true"><p>{TEXT}</p></div>
}