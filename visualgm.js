// Define the games array at the VERY TOP of the file
const games = [
    {
        id: 1,
        title: "Run 3",
        category: "hot",
        game_url: "https://harshulmoon.github.io/iframes/run3.html",
        thumbnail_url: "thumbnail_assets/run3.png"
    },
    {
        id: 2,
        title: "Burning Rubber 5",
        category: ["hot", "car"],
        game_url: "https://harshulmoon.github.io/iframes/brubber.html",
        thumbnail_url: "thumbnail_assets/burningrubber5.jpg"
    },
    {
        id: 3,
        title: "Drive Mad",
        category: ["hot", "car"],
        game_url: "https://harshulmoon.github.io/iframes/drivemad.html",
        thumbnail_url: "thumbnail_assets/drivemad.jpeg"
    },
    {
        id: 4,
        title: "Five Nights at Epstein's",
        category: "hot",
        game_url: "https://harshulmoon.github.io/iframes/fnae.html",
        thumbnail_url: "thumbnail_assets/fnae.jpeg"
    },
    {
        id: 5,
        title: "Retro Bowl",
        category: ["hot", "sports"],
        game_url: "https://harshulmoon.github.io/iframes/retrobowl.html",
        thumbnail_url: "thumbnail_assets/retrobowl.png"
    },
    {
        id: 6,
        title: "Minecraft",
        category: ["hot", "action"],
        game_url: "https://harshulmoon.github.io/iframes/eaglercraft.html",
        thumbnail_url: "thumbnail_assets/minecraft.jpeg"
    },
    {
        id: 7,
        title: "Slope",
        category: ["hot", "action"],
        game_url: "https://harshulmoon.github.io/iframes/slope.html",
        thumbnail_url: "thumbnail_assets/slope.jpeg"
    },
    {
        id: 8,
        title: "Plants vs. Zombies",
        category: ["hot", "action"],
        game_url: "https://harshulmoon.github.io/iframes/pvz.html",
        thumbnail_url: "thumbnail_assets/pvz.jpg"
    },
    {
        id: 9,
        title: "Jacksmith",
        category: "action",
        game_url: "https://harshulmoon.github.io/iframes/jacksmith.html",
        thumbnail_url: "thumbnail_assets/jacksmith.jpeg"
    },
    {
        id: 10,
        title: "Ultrakill",
        category: ["hot", "shooting", "action"],
        game_url: "https://harshulmoon.github.io/iframes/ultrakillweb.html",
        thumbnail_url: "thumbnail_assets/ultrakill.jpg"
    },
    {
        id: 11,
        title: "Happy Wheels",
        category: ["hot", "action"],
        game_url: "https://harshulmoon.github.io/iframes/happywheels.html",
        thumbnail_url: "thumbnail_assets/happywheels.jpg"
    },
    {
        id: 12,
        title: "R.E.P.O",
        category: ["hot", "action"],
        game_url: "https://harshulmoon.github.io/iframes/repo.html",
        thumbnail_url: "thumbnail_assets/repo.jpg"
    },
    {
        id: 13,
        title: "Plague Inc.",
        category: "hot",
        game_url: "https://harshulmoon.github.io/iframes/plagueinc.html",
        thumbnail_url: "thumbnail_assets/plagueinc.jpeg"
    },
    {
        id: 14,
        title: "Bowmasters",
        category: "action",
        game_url: "https://rawcdn.githack.com/bubbls/youtube-playables/main/bowmasters/index.html",
        thumbnail_url: "thumbnail_assets/bowmasters.png"
    },
    {
        id: 15,
        title: "Crossy Road",
        category: "action",
        game_url: "https://harshulmoon.github.io/iframes/crossyroads.html",
        thumbnail_url: "thumbnail_assets/crossyroad.jpeg"
    },
    {
        id: 16,
        title: "Cut the Rope",
        category: "hot",
        game_url: "https://rawcdn.githack.com/bubbls/youtube-playables/main/cut-the-rope/index.html",
        thumbnail_url: "thumbnail_assets/cuttherope.jpg"
    },
    {
        id: 17,
        title: "Terraria",
        category: "action",
        game_url: "https://rawcdn.githack.com/web-ports/terraria/main/index.html",
        thumbnail_url: "thumbnail_assets/terraria.jpeg"
    },
    {
        id: 18,
        title: "DOOM",
        category: "shooting",
        game_url: "https://harshulmoon.github.io/iframes/doom.html",
        thumbnail_url: "thumbnail_assets/doom.png"
    },
    {
        id: 19,
        title: "Basketball Stars",
        category: ["hot", "sports"],
        game_url: "https://genizymath.github.io/iframe/272-ff.html",
        thumbnail_url: "thumbnail_assets/basketballST.png"
    },
    {
        id: 20,
        title: "Kindergarten",
        category: ["hot"],
        game_url: "https://rawcdn.githack.com/genizy/web-port/main/kindergarten/1/index.html",
        thumbnail_url: "thumbnail_assets/kindergarten1.png"
    },
    {
        id: 21,
        title: "Pizza Tower",
        category: ["hot", "action"],
        game_url: "https://genizymath.github.io/iframe/267-fix2.html",
        thumbnail_url: "thumbnail_assets/pizzatower.png"
    },
    {
        id: 22,
        title: "Geometry Dash",
        category: ["hot"],
        game_url: "https://harshulmoon.github.io/iframes/geometrydash.html",
        thumbnail_url: "thumbnail_assets/geometrydash.png"
    },
    {
        id: 23,
        title: "Tabs",
        category: ["hot", "action"],
        game_url: "https://rawcdn.githack.com/web-ports/tabs/main/index.html",
        thumbnail_url: "thumbnail_assets/tabs.png"
    },
    {
        id: 24,
        title: "Flick Goal",
        category: ["hot", "sports"],
        game_url: "https://rawcdn.githack.com/genizy/brainrot/main/flick-goal/index.html",
        thumbnail_url: "thumbnail_assets/flickgoal.png"
    },
    {
        id: 25,
        title: "Madness project nexus",
        category: ["hot", "action", "shooting"],
        game_url: "https://genizymath.github.io/iframe/471-fix.html",
        thumbnail_url: "thumbnail_assets/mpn.png"
    },
    {
        id: 26,
        title: "Real Flight Simulator",
        category: ["hot"],
        game_url: "https://rawcdn.githack.com/bubbls/UGS-Assets/main/flight%20sim/index.html",
        thumbnail_url: "thumbnail_assets/realflightsim.png"
    }
];
