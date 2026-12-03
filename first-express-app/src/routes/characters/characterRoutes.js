// @ts-nocheck
import express from "express";
import { fetchApi } from "../../fetch.js";
import charactersJson from "./characters.json" with { type: "json" };
const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const size = parseInt(req.query.size) || 50;
    const offset = (page - 1) * size;

    const info = {
      page: 1,
      totalPages: Math.floor(charactersJson.length / size + 1),
      previousPage: null,
      nextPage: `localhost:3000/api/characters?page=${page + 1}?size=${size}`,
    };

    if (page > 1) {
      info.previousPage = `localhost:3000/api/characters?page=${page - 1}?size=${size}`;
    }
    if (offset >= charactersJson.length) {
      info.nextPage = null;
    }

    const characters = charactersJson.slice(offset, offset + size);

    res.json({
      info,
      data: characters,
    });
  } catch (error) {
    res.status(500).json({ error: "Error al obtener los personajes" });
  }
});

router.get("/:filter", async (req, res) => {
  try {
    const filter = req.params.filter.toLowerCase();
    const allowedFilters = [
      "films",
      "shortfilms",
      "tvshows",
      "videogames",
      "parkattractions",
      "allies",
      "enemies",
    ];
    if (!allowedFilters.includes(filter)) {
      return res.status(400).json({ error: "Filtro no permitido" });
    }

    const collection = charactersJson.flatMap((character) => {
      switch (filter) {
        case "films":
          return character.films;
        case "shortfilms":
          return character.shortFilms;
        case "tvshows":
          return character.tvShows;
        case "videogames":
          return character.videoGames;
        case "parkattractions":
          return character.parkAttractions;
        case "allies":
          return character.allies;
        case "enemies":
          return character.enemies;
        default:
          return [];
      }
    });

    res.json({
      info: {
        total: collection.length,
        filter: filter,
      },
      [filter]: collection,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener las películas" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const character = await fetchApi(
      "https://api.disneyapi.dev/character/" + id,
      {
        method: "GET",
      },
    );
    if (!character.data || character.data.length === 0) {
      return res.status(404).json({ error: "Personaje no encontrado" });
    }

    const characterData = character.data;
    res.json(characterData);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener el personaje" });
  }
});

export default router;
