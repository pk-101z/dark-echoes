import { useState } from "react";
import { episodeList } from "./data"

function App() {
  const [episode, setEpisode] = useState(episodeList);
  const [selectedEpisode, getSelectedEpisode] = useState(null);
  

function EpisodeDetails(){
  if (!selectedEpisode) {
    return (
      <section className="details">
        <h2>Episode Details</h2>
      </section>
    );
  }
  return(
    <section className="details">
      <h2>{selectedEpisode.title}</h2>
      <p>Episode #{selectedEpisode.id}</p>
      <p>{selectedEpisode.description}</p>
      <button><a href="https://cats.com">Watch Now</a></button>
    </section>
  );
}


  function EpisodeList(){
    return (
      <section className="list">  
      <h2>Episodes</h2>
        <ol>
          {episode.map(item => {
            return <li className="episode" key={item.id}><button onClick={( ) => getSelectedEpisode(item)}>{item.title}</button></li>;
          })}
        </ol>
      </section>

    );
  }
  
  
  
  
  return (
    <>
    <header>
      <h1>Dark Echos</h1>
    <main>
      <EpisodeList />
      <EpisodeDetails />
    </main>
    </header>
    </>
  );
}

export default App;