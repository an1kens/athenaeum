# Athenæum

Learn art history by exploring Anika's very own Athenaeum: https://an1kens.github.io/athenaeum/

- **The temple:** glide in through the columns.
- **The Great Hall:** a round hall with four doors, each in the style of its era.
- **The wings:** behind each door is a room with three more doors, one for each period.
- **The rooms:** twelve rooms and 69 works, from Lascaux to the present, each with a plaque.

## Run it

It is a plain static site with no build step.

```bash
python3 -m http.server -d site 8000
```

## Where things are

- `site/intros.js`: the introduction to each room
- `site/works.js`: the artworks and their plaques
- `site/temple.js`, `hall.js`, `doors.js`, `rooms.js`: the building, made with three.js
- `site/art/`: the images

## Images

Images come from Wikimedia Commons and Wikipedia, and are listed with their sources and licences on the [credits page](https://an1kens.github.io/athenaeum/credits/). The works in the Contemporary room are still in copyright and are shown small, with commentary, under fair use. If you hold the rights to one and would like it removed, please open an issue.
