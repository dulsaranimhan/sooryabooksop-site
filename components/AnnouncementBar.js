import { SITE, waLink } from "@/lib/site";

export default function AnnouncementBar() {
  return (
    <div className="announce">
      <div className="container announce__row">
        <p>Back to school · Atlas book offers · {SITE.branches.join(" and ")}</p>
        <a href={waLink("Hello Soorya Bookshop!")} target="_blank" rel="noopener noreferrer">
          Order on WhatsApp {SITE.phone}
        </a>
      </div>
    </div>
  );
}
