import { Link } from 'react-router-dom';
import { ArrowRight, GitBranch } from 'lucide-react';
import { content, cities } from '../../content';
import { StatusBadge } from '../../components/shared';
import { formatDate } from '../../lib/time';

export function Alternatives({
  cityId,
  alternativeId,
}: {
  cityId?: string;
  alternativeId?: string;
}) {
  const alternatives = content.trip.alternatives.filter(
    (a) =>
      (!cityId || a.options.some((o) => o.cityIds.includes(cityId))) &&
      (!alternativeId || a.id === alternativeId),
  );
  return (
    <>
      {alternatives.map((a) => (
        <section className="alternative-panel" key={a.id}>
          <div className="alternative-title">
            <GitBranch size={24} aria-hidden="true" />
            <h2>{a.label}</h2>
            <StatusBadge status={a.status} />
          </div>
          <p>
            {a.startDate === a.endDate
              ? formatDate(a.startDate)
              : `${formatDate(a.startDate)} a ${formatDate(a.endDate)}`}
            . {a.options.length} opções em avaliação.
          </p>
          <div className="alternative-options">
            {a.options.map((o) => (
              <div className="alternative-option" key={o.id}>
                <StatusBadge status={o.status} />
                <h3>{o.label}</h3>
                <p>{o.notes}</p>
                <div className="inline-links">
                  {o.cityIds.map((id) => (
                    <Link key={id} to={`/cidades/${id}`}>
                      {cities.get(id)?.name.default}
                      <ArrowRight size={15} />
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
