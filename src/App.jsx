import Card from './components/Card.jsx';
import propsImg from './assets/props-card.jpg';
import useStateImg from './assets/usestate-card.jpg';
import componentsImg from './assets/components-card.jpg';
import uiStateImg from './assets/ui-state-card.jpg';
import eventsImg from './assets/events-card.jpg';
import conditionalImg from './assets/conditional-card.jpg';
import listsImg from './assets/lists-card.jpg';
import useEffectImg from './assets/useeffect-card.svg';
import gridImg from './assets/grid-card.svg';

function App() {
  return (
    <main className="app">
      <header className="app__header">
        <p className="app__eyebrow">React Mini Project</p>
        <h1 className="app__heading">Interactive Like Cards</h1>
        <p className="app__subheading">
          Each card receives <code>title</code> and <code>image</code> props from <code>App</code> and
          manages its own <code>useState</code> like/unlike state.
        </p>
      </header>

      <section className="card-grid" aria-label="Cards">
        <Card title="Mastering React Props" image={propsImg} />
        <Card title="Understanding useState Hook" image={useStateImg} />
        <Card title="Building Reusable Components" image={componentsImg} />
        <Card title="Clean UI State Management" image={uiStateImg} />
        <Card title="Handling Events in React" image={eventsImg} />
        <Card title="Conditional Rendering Patterns" image={conditionalImg} />
        <Card title="Rendering Lists with Map & Keys" image={listsImg} />
        <Card title="Using the useEffect Hook" image={useEffectImg} />
        <Card title="Responsive CSS Grid Layouts" image={gridImg} />
      </section>
    </main>
  );
}

export default App;
