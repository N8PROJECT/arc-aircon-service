import { services } from "../data/site";

export function PricingTable({ packages = services }: { packages?: ReadonlyArray<(typeof services)[number]> }) {
  return <div className="pricing-table">
    <table>
      <caption>Pricing packages (SGD)</caption>
      <thead>
        <tr><th scope="col">Units</th>{packages.map(service => <th key={service.slug} scope="col">{service.title}</th>)}</tr>
      </thead>
      <tbody>
        {[1, 2, 3, 4, 5].map((units, index) => <tr key={units}>
          <th scope="row">{units}</th>
          {packages.map(service => <td key={service.slug}>${service.rates[index]}</td>)}
        </tr>)}
      </tbody>
    </table>
  </div>;
}
