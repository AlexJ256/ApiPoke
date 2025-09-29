import React, { useState, useEffect } from 'react';
import { Card, Image, Text, Container, SimpleGrid,} from '@mantine/core';

const PokemonList = () => {
    const [pokemons, setPokemons] = useState([]);
    const limit=20;
    useEffect(() => {
        const fetchPokemons = async () => {
            const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit='+limit);
            const Data = await response.json();
            
            const detailPromises = Data.results.map(async (pokemonRef) => {
                const responsePoke = await fetch(pokemonRef.url);
                const DataPoke = await responsePoke.json();

                return {
                    id: DataPoke.id,
                    name: DataPoke.name,
                    spritefront: DataPoke.sprites.front_default,
                    spriteBack: DataPoke.sprites.back_default,
                    tipo: DataPoke.types[0].type.name,
                };
            });

            const pokemonDetails = await Promise.all(detailPromises);
            setPokemons(pokemonDetails);

        };
        fetchPokemons();
  }, []);

  return (
    <Container style={{backgroundColor: "gray", borderRadius: 30}}>
      <h1>Pokédex</h1>
      
        <SimpleGrid cols={3}>
            {pokemons.map((pokemon) => (
            <Card 
                style={{backgroundColor: "cyan", borderRadius:30}}
                shadow="sm" 
                padding="xs" 
                radius="xs" 
                withBorder
            >
                <Card.Section>
                <Image
                    src={pokemon.spritefront}
                    height={120}
                    fit="contain"
                />
                <Image 
                    src={pokemon.spriteBack}
                    height={120}
                    fit="contain"
                    />
                </Card.Section>

                <section style={{backgroundColor: "beige", borderRadius: 15}}>
                    <Text>
                        {pokemon.name}
                    </Text>
                    
                    <Text>
                        Tipo: {pokemon.tipo}
                    </Text>

                    <Text>
                        Id: {pokemon.id}
                    </Text>
                </section>

            </Card>
            
            )
            )}
        </SimpleGrid>
    </Container>
  );
};

export default PokemonList;