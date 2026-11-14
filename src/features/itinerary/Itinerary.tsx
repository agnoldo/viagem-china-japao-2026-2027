import { Link, useSearchParams } from 'react-router-dom';
import { Calendar } from './Calendar';
import { Alternatives } from './Alternatives';
import { TripMap } from './TripMap';
import { CalendarDays, List, Map } from 'lucide-react';
import { ArrowRight, BedDouble, Plane, TrainFront, MapPin } from 'lucide-react';
import { content, cities } from '../../content';
import { PageHeading, StatusBadge, Section } from '../../components/shared';
import { formatDate } from '../../lib/time';
export function Itinerary() {
  const [params, setParams] = useSearchParams();
  const view = ['lista', 'mapa'].includes(params.get('visao') ?? '')
    ? params.get('visao')
    : 'calendario';
  return (
    <>
      <PageHeading
        title="Plano da viagem"
        description={`${content.days.length} dias registrados. Os trechos ainda não informados permanecem em aberto.`}
      />
      <div className="trip-summary">
        <span>
          {formatDate(content.trip.startDate, { day: 'numeric', month: 'short', year: 'numeric' })}{' '}
          <ArrowRight size={17} />{' '}
          {formatDate(content.trip.endDate, { day: 'numeric', month: 'short', year: 'numeric' })}
        </span>
        {(!content.trip.startDate || !content.trip.endDate) && (
          <span>Datas gerais da viagem a definir</span>
        )}
        <span>China e Japão · roteiro em definição</span>
      </div>
      <div className="itinerary-views" role="group" aria-label="Visualização do roteiro">
        {(
          [
            ['calendario', 'Calendário', CalendarDays],
            ['lista', 'Lista', List],
            ['mapa', 'Mapa', Map],
          ] as const
        ).map(([value, label, Icon]) => (
          <button
            key={value}
            type="button"
            aria-pressed={view === value}
            onClick={() => {
              const next = new URLSearchParams(params);
              next.set('visao', value);
              setParams(next, { replace: true, preventScrollReset: true });
            }}
          >
            <Icon size={18} aria-hidden="true" />
            {label}
          </button>
        ))}
      </div>
      {view === 'calendario' ? (
        <Calendar />
      ) : view === 'mapa' ? (
        <TripMap />
      ) : (
        <Section title="Dia a dia">
          <div className="trip-timeline">
            {content.days.map((day, index) => {
              const city = cities.get(day.cityId)!;
              const routes = [...content.flights, ...content.trains, ...content.transfers].filter(
                (r) => r.from.date === day.date,
              );
              const newCity = index === 0 || content.days[index - 1].cityId !== day.cityId;
              return (
                <div className="trip-day" key={day.date}>
                  {newCity && (
                    <Link className="timeline-city" to={`/cidades/${city.id}`}>
                      <MapPin size={18} />
                      <strong>{city.name.default}</strong>
                      <span>{city.name.local}</span>
                      <StatusBadge status={city.status} />
                    </Link>
                  )}
                  <Link className="trip-day-main" to={`/hoje/${day.date}`}>
                    <div className="timeline-date">
                      <strong>{formatDate(day.date, { day: '2-digit' })}</strong>
                      <span>{formatDate(day.date, { month: 'short' })}</span>
                    </div>
                    <div className="row-main">
                      <strong>{day.summary}</strong>
                      <span>
                        {day.activities.length
                          ? `${day.activities.length} itens no roteiro`
                          : 'Programação a definir'}
                        {day.hotelId && (
                          <>
                            {' '}
                            · <BedDouble size={14} aria-label="Hospedagem" /> Hospedagem cadastrada
                          </>
                        )}
                      </span>
                    </div>
                    <StatusBadge status={day.status} />
                    <ArrowRight size={18} />
                  </Link>
                  {routes.map((r) => (
                    <Link className="timeline-transport" to={`/trecho/${r.id}`} key={r.id}>
                      {r.kind === 'flight' ? <Plane size={16} /> : <TrainFront size={16} />}
                      <span>
                        {cities.get(r.from.cityId)?.name.default} →{' '}
                        {cities.get(r.to.cityId)?.name.default}
                      </span>
                      <StatusBadge status={r.status} />
                    </Link>
                  ))}
                </div>
              );
            })}
          </div>
        </Section>
      )}
      <div className="itinerary-reference">
        <details className="itinerary-disclosure">
          <summary>Notas gerais da viagem</summary>
          <div className="itinerary-notes">
            {content.trip.notes.map((note) => (
              <p key={note}>{note}</p>
            ))}
          </div>
        </details>
        {content.trip.alternatives.length > 0 && (
          <details className="itinerary-disclosure" id="alternativas">
            <summary>Decisões do roteiro ({content.trip.alternatives.length})</summary>
            <Alternatives />
          </details>
        )}
      </div>
    </>
  );
}
