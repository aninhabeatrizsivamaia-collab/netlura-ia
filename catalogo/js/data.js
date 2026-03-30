/* ====================================
   DATA.JS - DADOS DAS CATEGORIAS DE FILMES
   Exporta objeto com catálogos personalizados para cada perfil
   ==================================== */

/* Objeto profilesCatalogs: cada perfil tem seu próprio catálogo de filmes */
export const profilesCatalogs = {
    // CATÁLOGO PARA ANA
    "Ana": [
        {
            title: "Para você",
            items: [
                {
                    img: "https://uploads.tracklist.com.br/file/uploads-tracklist-com-br/2026/03/o-diabo-veste-prada-2.jpg", 
                    top10: true, badge: "Clássico", badgeColor: "red", progress: 50,
                    youtube: "https://www.youtube.com/watch?v=Z3LhtAcoTAA"
                },
                {
                    img: "https://aventurasnahistoria.com.br/wp-content/uploads/entretenimento/gladiador_2_VvnGVes.jpg", 
                    progress: 0,
                    youtube: "https://www.youtube.com/watch?v=cXg62-t8BWs"
                },
                {
                    img: "https://i.ytimg.com/vi/OQgySPQ5M3Y/maxresdefault.jpg", 
                    progress: 0,
                    youtube: "https://www.youtube.com/watch?v=zckJCxYxn1g"
                },
            ]
        },
        {
            title: "Séries",
            items: [
                { img: "https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?q=80&w=600&auto=format&fit=crop", top10: true, badge: "Nova temporada", badgeColor: "red", youtube: "https://www.youtube.com/watch?v=wLo9bfgla4k" },
                { img: "https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?q=80&w=600&auto=format&fit=crop", top10: true, youtube: "https://www.youtube.com/watch?v=wLo9bfgla4k" },
            ]
        }
    ],
    // CATÁLOGO PARA MARIA
    "Maria": [
        {
            title: "Recomendados",
            items: [
                {
                    img: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=600&auto=format&fit=crop",
                    progress: 25,
                    youtube: "https://www.youtube.com/watch?v=rFX5LAKxzhg"
                },
                {
                    img: "https://images.unsplash.com/photo-1533613220915-609f21a91293?q=80&w=600&auto=format&fit=crop",
                    top10: true, badge: "Clássico", badgeColor: "red",
                    youtube: "https://www.youtube.com/watch?v=6ZfuNTqbHE8"
                },
                {
                    img: "https://images.unsplash.com/photo-1489599849228-4da012f74183?q=80&w=600&auto=format&fit=crop",
                    progress: 0,
                    youtube: "https://www.youtube.com/watch?v=KfVfDBVg1qc"
                },
            ]
        },
        {
            title: "Romance",
            items: [
                { img: "https://images.unsplash.com/photo-1578574587620-246acf0b6461?q=80&w=600&auto=format&fit=crop", youtube: "https://www.youtube.com/watch?v=1Xh-HNLWvE0" },
                { img: "https://images.unsplash.com/photo-1533928298208-27ff66555d0d?q=80&w=600&auto=format&fit=crop", badge: "Nova temporada", badgeColor: "red", youtube: "https://www.youtube.com/watch?v=ZsJz2TJAPj0" },
            ]
        }
    ],
    // CATÁLOGO PARA GUSTAVO
    "Gustavo": [
        {
            title: "Ação e Aventura",
            items: [
                {
                    img: "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=600&auto=format&fit=crop",
                    top10: true,
                    youtube: "https://www.youtube.com/watch?v=M7lc1BCxL00"
                },
                {
                    img: "https://images.unsplash.com/photo-1568876694728-451bbf694b72?q=80&w=600&auto=format&fit=crop",
                    progress: 45,
                    youtube: "https://www.youtube.com/watch?v=rkQwI3_5zfs"
                },
                {
                    img: "https://images.unsplash.com/photo-1489599849228-4da012f74183?q=80&w=600&auto=format&fit=crop",
                    top10: true, badge: "Top 10", badgeColor: "red",
                    youtube: "https://www.youtube.com/watch?v=KfVfDBVg1qc"
                },
            ]
        },
        {
            title: "Ficção Científica",
            items: [
                { img: "https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=600&auto=format&fit=crop", top10: true, youtube: "https://www.youtube.com/watch?v=8LayxQV6VCE" },
                { img: "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=600&auto=format&fit=crop", youtube: "https://www.youtube.com/watch?v=8LayxQV6VCE" },
            ]
        }
    ],
    // CATÁLOGO PARA SOPHIA
    "Sophia": [
        {
            title: "Filmes Infantis",
            items: [
                {
                    img: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?q=80&w=600&auto=format&fit=crop",
                    progress: 30,
                    youtube: "https://www.youtube.com/watch?v=JSCrjtUZDTE"
                },
                {
                    img: "https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?q=80&w=600&auto=format&fit=crop",
                    top10: true,
                    youtube: "https://www.youtube.com/watch?v=b9d2Qa6u91A"
                },
                {
                    img: "https://images.unsplash.com/photo-1533613220915-609f21a91293?q=80&w=600&auto=format&fit=crop",
                    progress: 60,
                    youtube: "https://www.youtube.com/watch?v=6ZfuNTqbHE8"
                },
            ]
        },
        {
            title: "Animação",
            items: [
                { img: "https://images.unsplash.com/photo-1578574587620-246acf0b6461?q=80&w=600&auto=format&fit=crop", youtube: "https://www.youtube.com/watch?v=1Xh-HNLWvE0" },
                { img: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=600&auto=format&fit=crop", badge: "Popular", badgeColor: "red", youtube: "https://www.youtube.com/watch?v=rFX5LAKxzhg" },
            ]
        }
    ]
};

/* Constante categories: array com todas as categorias de filmes (padrão) */
export const categories = [
    // CATEGORIA 1: "Para você"
    // Filmes personalizados recomendados para o usuário
    {
        title: "Para você",
        items: [
            {
                img: "https://uploads.tracklist.com.br/file/uploads-tracklist-com-br/2026/03/o-diabo-veste-prada-2.jpg", top10: true, badge: "Clássico", badgeColor: "red", progress: 50,
                youtube: "https://www.youtube.com/watch?v=Z3LhtAcoTAA"
            },
            {
                img: "https://aventurasnahistoria.com.br/wp-content/uploads/entretenimento/gladiador_2_VvnGVes.jpg", progress: 0,
                youtube: "https://www.youtube.com/watch?v=cXg62-t8BWs"
            },
            {
                img: "https://i.ytimg.com/vi/OQgySPQ5M3Y/maxresdefault.jpg", progress: 0,
                youtube: "https://www.youtube.com/watch?v=zckJCxYxn1g"
            },
            {
                img: "https://ingresso-a.akamaihd.net/img/cinema/cartaz/14413-destaque.jpg", progress: 25,
                youtube: "https://www.youtube.com/watch?v=a06zxOyQrAs"
            },
            {
                img: "https://ingresso-a.akamaihd.net/img/cinema/cartaz/14413-destaque.jpg", progress: 0,
                youtube: "https://www.youtube.com/watch?v=a06zxOyQrAs"
            },
        ]
    },
    // CATEGORIA 2: "Séries"
    // Conteúdo focado em séries de televisão
    {
        title: "Séries",
        items: [
            { img: "https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?q=80&w=600&auto=format&fit=crop", top10: true, badge: "Nova temporada", badgeColor: "red", youtube: "https://www.youtube.com/watch?v=wLo9bfgla4k" },
            { img: "https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?q=80&w=600&auto=format&fit=crop", top10: true, youtube: "https://www.youtube.com/watch?v=wLo9bfgla4k" },
            { img: "https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?q=80&w=600&auto=format&fit=crop", badge: "Novo episódio", badgeColor: "red", youtube: "https://www.youtube.com/watch?v=wLo9bfgla4k" },
            { img: "https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?q=80&w=600&auto=format&fit=crop", badge: "Novidade", badgeColor: "red", youtube: "https://www.youtube.com/watch?v=wLo9bfgla4k" },
        ]
    },
    // CATEGORIA 3: "Para maratonar"
    // Séries e filmes bons para assistir em sequência
    {
        title: "Para maratonar",
        items: [
            { img: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?q=80&w=600&auto=format&fit=crop", top10: true, youtube: "https://www.youtube.com/watch?v=wLo9bfgla4k" },
            { img: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?q=80&w=600&auto=format&fit=crop", top10: true, badge: "Novidade", badgeColor: "red", youtube: "https://www.youtube.com/watch?v=wLo9bfgla4k" },
            { img: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?q=80&w=600&auto=format&fit=crop", top10: true, badge: "Novo episódio", badgeColor: "red", youtube: "https://www.youtube.com/watch?v=wLo9bfgla4k" },
            { img: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?q=80&w=600&auto=format&fit=crop", top10: true, badge: "Novo episódio", badgeColor: "red", youtube: "https://www.youtube.com/watch?v=wLo9bfgla4k" },
        ]
    }
];
