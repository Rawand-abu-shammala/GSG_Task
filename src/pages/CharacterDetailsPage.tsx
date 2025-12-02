import { useParams } from 'react-router-dom';
import { useCharacter } from '../hooks/useCharacter';

export default function CharacterDetailsPage() {
  // Grab the "id" from the URL
  const params = useParams();
  const id = params.id ? Number(params.id) : undefined;

  // Fetch character + episodes using the custom hook
  const { charQuery, episodesQuery } = useCharacter(id ?? 0);

  // If there's no id in the URL, show a simple fallback
  if (!id) {
    return <p>Character ID is missing.</p>;
  }

  const { data: character, isLoading, isError } = charQuery;
  const {
    data: episodes,
    isLoading: loadingEpisodes,
    isError: errorEpisodes,
  } = episodesQuery;

  // Show loading state for the character
  if (isLoading) return <p>Loading character...</p>;

  // Show error state for the character
  if (isError) return <p>Error loading character.</p>;

  return (
    <div style={{ padding: 20 }}>
      <h1>{character?.name}</h1>

      {/* Character Image */}
      <img
        src={character?.image}
        alt={character?.name}
        style={{ width: 200, borderRadius: 8 }}
      />

      {/* Basic info */}
      <p>Status: {character?.status}</p>
      <p>Species: {character?.species}</p>
      <p>Gender: {character?.gender}</p>

      <h2 style={{ marginTop: 20 }}>Episodes</h2>

      {/* Episodes list with loading and error UI */}
      {loadingEpisodes ? (
        <p>Loading episodes...</p>
      ) : errorEpisodes ? (
        <p>Error loading episodes.</p>
      ) : (
        <ul>
          {episodes?.map((ep) => (
            <li key={ep.id}>
              {ep.name} — EP{ep.id}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
