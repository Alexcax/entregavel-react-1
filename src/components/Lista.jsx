export default function Lista({ itens }) {
  return <ul>{itens.map((item, indice) => <li key={JSON.stringify([item, indice])}>{item}</li>)}</ul>
}
