// const fetchProducts = async() => {
//     const data=await fetch("https://jsonplaceholder.typicode.com/photos")
//     const response=await data.json()
//     console.log(response)
// }

// fetchProducts()

let randomImages = [
    {
        "albumId": 1,
        "id": 1,
        "title": "accusamus beatae ad facilis cum similique qui sunt",
        "url": "https://picsum.photos/seed/1/600",
        "thumbnailUrl": "https://picsum.photos/seed/1/150"
    },
    {
        "albumId": 1,
        "id": 2,
        "title": "reprehenderit est deserunt velit ipsam",
        "url": "https://picsum.photos/seed/2/600",
        "thumbnailUrl": "https://picsum.photos/seed/2/150"
    },
    {
        "albumId": 1,
        "id": 3,
        "title": "officia porro iure quia iusto qui ipsa ut modi",
        "url": "https://picsum.photos/seed/3/600",
        "thumbnailUrl": "https://picsum.photos/seed/3/150"
    },
    {
        "albumId": 1,
        "id": 4,
        "title": "culpa odio esse rerum omnis laboriosam voluptate repudiandae",
        "url": "https://picsum.photos/seed/4/600",
        "thumbnailUrl": "https://picsum.photos/seed/4/150"
    },
    {
        "albumId": 1,
        "id": 5,
        "title": "natus nisi omnis corporis facere molestiae rerum in",
        "url": "https://picsum.photos/seed/5/600",
        "thumbnailUrl": "https://picsum.photos/seed/5/150"
    },
    {
        "albumId": 1,
        "id": 6,
        "title": "accusamus ea aliquid et amet sequi nemo",
        "url": "https://picsum.photos/seed/6/600",
        "thumbnailUrl": "https://picsum.photos/seed/6/150"
    },
    {
        "albumId": 1,
        "id": 7,
        "title": "officia delectus consequatur vero aut veniam explicabo molestias",
        "url": "https://picsum.photos/seed/7/600",
        "thumbnailUrl": "https://picsum.photos/seed/7/150"
    },
    {
        "albumId": 1,
        "id": 8,
        "title": "aut porro officiis laborum odit ea laudantium corporis",
        "url": "https://picsum.photos/seed/8/600",
        "thumbnailUrl": "https://picsum.photos/seed/8/150"
    },
    {
        "albumId": 1,
        "id": 9,
        "title": "qui eius qui autem sed",
        "url": "https://picsum.photos/seed/9/600",
        "thumbnailUrl": "https://picsum.photos/seed/9/150"
    },
    {
        "albumId": 1,
        "id": 10,
        "title": "beatae et provident et ut vel",
        "url": "https://picsum.photos/seed/10/600",
        "thumbnailUrl": "https://picsum.photos/seed/10/150"
    },
    {
        "albumId": 1,
        "id": 11,
        "title": "nihil at amet non hic quia qui",
        "url": "https://picsum.photos/seed/11/600",
        "thumbnailUrl": "https://picsum.photos/seed/11/150"
    },
    {
        "albumId": 1,
        "id": 12,
        "title": "mollitia soluta ut rerum eos aliquam consequatur perspiciatis maiores",
        "url": "https://picsum.photos/seed/12/600",
        "thumbnailUrl": "https://picsum.photos/seed/12/150"
    },
    {
        "albumId": 1,
        "id": 13,
        "title": "repudiandae iusto deleniti rerum",
        "url": "https://picsum.photos/seed/13/600",
        "thumbnailUrl": "https://picsum.photos/seed/13/150"
    },
    {
        "albumId": 1,
        "id": 14,
        "title": "est necessitatibus architecto ut laborum",
        "url": "https://picsum.photos/seed/14/600",
        "thumbnailUrl": "https://picsum.photos/seed/14/150"
    },
    {
        "albumId": 1,
        "id": 15,
        "title": "harum dicta similique quis dolore earum ex qui",
        "url": "https://picsum.photos/seed/15/600",
        "thumbnailUrl": "https://picsum.photos/seed/15/150"
    },
    {
        "albumId": 1,
        "id": 16,
        "title": "iusto sunt nobis quasi veritatis quas expedita voluptatum deserunt",
        "url": "https://picsum.photos/seed/16/600",
        "thumbnailUrl": "https://picsum.photos/seed/16/150"
    },
    {
        "albumId": 1,
        "id": 17,
        "title": "natus doloribus necessitatibus ipsa",
        "url": "https://picsum.photos/seed/17/600",
        "thumbnailUrl": "https://picsum.photos/seed/17/150"
    },
    {
        "albumId": 1,
        "id": 18,
        "title": "laboriosam odit nam necessitatibus et illum dolores reiciendis",
        "url": "https://picsum.photos/seed/18/600",
        "thumbnailUrl": "https://picsum.photos/seed/18/150"
    },
    {
        "albumId": 1,
        "id": 19,
        "title": "perferendis nesciunt eveniet et optio a",
        "url": "https://picsum.photos/seed/19/600",
        "thumbnailUrl": "https://picsum.photos/seed/19/150"
    },
    {
        "albumId": 1,
        "id": 20,
        "title": "assumenda voluptatem laboriosam enim consequatur veniam placeat reiciendis error",
        "url": "https://picsum.photos/seed/20/600",
        "thumbnailUrl": "https://picsum.photos/seed/20/150"
    },
    {
        "albumId": 1,
        "id": 21,
        "title": "ad et natus qui",
        "url": "https://picsum.photos/seed/21/600",
        "thumbnailUrl": "https://picsum.photos/seed/21/150"
    },
    {
        "albumId": 1,
        "id": 22,
        "title": "et ea illo et sit voluptas animi blanditiis porro",
        "url": "https://picsum.photos/seed/22/600",
        "thumbnailUrl": "https://picsum.photos/seed/22/150"
    },
    {
        "albumId": 1,
        "id": 23,
        "title": "harum velit vero totam",
        "url": "https://picsum.photos/seed/23/600",
        "thumbnailUrl": "https://picsum.photos/seed/23/150"
    },
    {
        "albumId": 1,
        "id": 24,
        "title": "beatae officiis ut aut",
        "url": "https://picsum.photos/seed/24/600",
        "thumbnailUrl": "https://picsum.photos/seed/24/150"
    },
    {
        "albumId": 1,
        "id": 25,
        "title": "facere non quis fuga fugit vitae",
        "url": "https://picsum.photos/seed/25/600",
        "thumbnailUrl": "https://picsum.photos/seed/25/150"
    },
    {
        "albumId": 1,
        "id": 26,
        "title": "asperiores nobis voluptate qui",
        "url": "https://picsum.photos/seed/26/600",
        "thumbnailUrl": "https://picsum.photos/seed/26/150"
    },
    {
        "albumId": 1,
        "id": 27,
        "title": "sit asperiores est quos quis nisi veniam error",
        "url": "https://picsum.photos/seed/27/600",
        "thumbnailUrl": "https://picsum.photos/seed/27/150"
    },
    {
        "albumId": 1,
        "id": 28,
        "title": "non neque eligendi molestiae repudiandae illum voluptatem qui aut",
        "url": "https://picsum.photos/seed/28/600",
        "thumbnailUrl": "https://picsum.photos/seed/28/150"
    },
    {
        "albumId": 1,
        "id": 29,
        "title": "aut ipsam quos ab placeat omnis",
        "url": "https://picsum.photos/seed/29/600",
        "thumbnailUrl": "https://picsum.photos/seed/29/150"
    },
    {
        "albumId": 1,
        "id": 30,
        "title": "odio enim voluptatem quidem aut nihil illum",
        "url": "https://picsum.photos/seed/30/600",
        "thumbnailUrl": "https://picsum.photos/seed/30/150"
    },
    {
        "albumId": 1,
        "id": 31,
        "title": "voluptate voluptates sequi",
        "url": "https://picsum.photos/seed/31/600",
        "thumbnailUrl": "https://picsum.photos/seed/31/150"
    },
    {
        "albumId": 1,
        "id": 32,
        "title": "ad enim dignissimos voluptatem similique",
        "url": "https://picsum.photos/seed/32/600",
        "thumbnailUrl": "https://picsum.photos/seed/32/150"
    },
    {
        "albumId": 1,
        "id": 33,
        "title": "culpa ipsam nobis qui fuga magni et mollitia",
        "url": "https://picsum.photos/seed/33/600",
        "thumbnailUrl": "https://picsum.photos/seed/33/150"
    },
    {
        "albumId": 1,
        "id": 34,
        "title": "vitae est facere quia itaque adipisci perferendis id maiores",
        "url": "https://picsum.photos/seed/34/600",
        "thumbnailUrl": "https://picsum.photos/seed/34/150"
    },
    {
        "albumId": 1,
        "id": 35,
        "title": "tenetur minus voluptatum et",
        "url": "https://picsum.photos/seed/35/600",
        "thumbnailUrl": "https://picsum.photos/seed/35/150"
    },
    {
        "albumId": 1,
        "id": 36,
        "title": "expedita rerum eaque",
        "url": "https://picsum.photos/seed/36/600",
        "thumbnailUrl": "https://picsum.photos/seed/36/150"
    },
    {
        "albumId": 1,
        "id": 37,
        "title": "totam voluptas iusto deserunt dolores",
        "url": "https://picsum.photos/seed/37/600",
        "thumbnailUrl": "https://picsum.photos/seed/37/150"
    },
    {
        "albumId": 1,
        "id": 38,
        "title": "natus magnam iure rerum pariatur molestias dolore nisi",
        "url": "https://picsum.photos/seed/38/600",
        "thumbnailUrl": "https://picsum.photos/seed/38/150"
    },
    {
        "albumId": 1,
        "id": 39,
        "title": "molestiae nam ullam et rerum doloribus",
        "url": "https://picsum.photos/seed/39/600",
        "thumbnailUrl": "https://picsum.photos/seed/39/150"
    },
    {
        "albumId": 1,
        "id": 40,
        "title": "est quas voluptates dignissimos sint praesentium nisi recusandae",
        "url": "https://picsum.photos/seed/40/600",
        "thumbnailUrl": "https://picsum.photos/seed/40/150"
    },
    {
        "albumId": 1,
        "id": 41,
        "title": "in voluptatem doloremque cum atque architecto deleniti",
        "url": "https://picsum.photos/seed/41/600",
        "thumbnailUrl": "https://picsum.photos/seed/41/150"
    },
    {
        "albumId": 1,
        "id": 42,
        "title": "voluptatibus a autem molestias voluptas architecto culpa",
        "url": "https://picsum.photos/seed/42/600",
        "thumbnailUrl": "https://picsum.photos/seed/42/150"
    },
    {
        "albumId": 1,
        "id": 43,
        "title": "eius hic autem ad beatae voluptas",
        "url": "https://picsum.photos/seed/43/600",
        "thumbnailUrl": "https://picsum.photos/seed/43/150"
    },
    {
        "albumId": 1,
        "id": 44,
        "title": "neque eum provident et inventore sed ipsam dignissimos quo",
        "url": "https://picsum.photos/seed/44/600",
        "thumbnailUrl": "https://picsum.photos/seed/44/150"
    },
    {
        "albumId": 1,
        "id": 45,
        "title": "praesentium fugit quis aut voluptatum commodi dolore corrupti",
        "url": "https://picsum.photos/seed/45/600",
        "thumbnailUrl": "https://picsum.photos/seed/45/150"
    },
    {
        "albumId": 1,
        "id": 46,
        "title": "quidem maiores in quia fugit dolore explicabo occaecati",
        "url": "https://picsum.photos/seed/46/600",
        "thumbnailUrl": "https://picsum.photos/seed/46/150"
    },
    {
        "albumId": 1,
        "id": 47,
        "title": "et soluta est",
        "url": "https://picsum.photos/seed/47/600",
        "thumbnailUrl": "https://picsum.photos/seed/47/150"
    },
    {
        "albumId": 1,
        "id": 48,
        "title": "ut esse id",
        "url": "https://picsum.photos/seed/48/600",
        "thumbnailUrl": "https://picsum.photos/seed/48/150"
    },
    {
        "albumId": 1,
        "id": 49,
        "title": "quasi quae est modi quis quam in impedit",
        "url": "https://picsum.photos/seed/49/600",
        "thumbnailUrl": "https://picsum.photos/seed/49/150"
    },
    {
        "albumId": 1,
        "id": 50,
        "title": "et inventore quae ut tempore eius voluptatum",
        "url": "https://picsum.photos/seed/50/600",
        "thumbnailUrl": "https://picsum.photos/seed/50/150"
    },
    {
        "albumId": 2,
        "id": 51,
        "title": "non sunt voluptatem placeat consequuntur rem incidunt",
        "url": "https://picsum.photos/seed/51/600",
        "thumbnailUrl": "https://picsum.photos/seed/51/150"
    },
    {
        "albumId": 2,
        "id": 52,
        "title": "eveniet pariatur quia nobis reiciendis laboriosam ea",
        "url": "https://picsum.photos/seed/52/600",
        "thumbnailUrl": "https://picsum.photos/seed/52/150"
    },
    {
        "albumId": 2,
        "id": 53,
        "title": "soluta et harum aliquid officiis ab omnis consequatur",
        "url": "https://picsum.photos/seed/53/600",
        "thumbnailUrl": "https://picsum.photos/seed/53/150"
    },
    {
        "albumId": 2,
        "id": 54,
        "title": "ut ex quibusdam dolore mollitia",
        "url": "https://picsum.photos/seed/54/600",
        "thumbnailUrl": "https://picsum.photos/seed/54/150"
    },
    {
        "albumId": 2,
        "id": 55,
        "title": "voluptatem consequatur totam qui aut iure est vel",
        "url": "https://picsum.photos/seed/55/600",
        "thumbnailUrl": "https://picsum.photos/seed/55/150"
    },
    {
        "albumId": 2,
        "id": 56,
        "title": "vel voluptatem esse consequuntur est officia quo aut quisquam",
        "url": "https://picsum.photos/seed/56/600",
        "thumbnailUrl": "https://picsum.photos/seed/56/150"
    },
    {
        "albumId": 2,
        "id": 57,
        "title": "vero est optio expedita quis ut molestiae",
        "url": "https://picsum.photos/seed/57/600",
        "thumbnailUrl": "https://picsum.photos/seed/57/150"
    },
    {
        "albumId": 2,
        "id": 58,
        "title": "rem pariatur facere eaque",
        "url": "https://picsum.photos/seed/58/600",
        "thumbnailUrl": "https://picsum.photos/seed/58/150"
    },
    {
        "albumId": 2,
        "id": 59,
        "title": "modi totam dolor eaque et ipsum est cupiditate",
        "url": "https://picsum.photos/seed/59/600",
        "thumbnailUrl": "https://picsum.photos/seed/59/150"
    },
    {
        "albumId": 2,
        "id": 60,
        "title": "ea enim temporibus asperiores placeat consectetur commodi ullam",
        "url": "https://picsum.photos/seed/60/600",
        "thumbnailUrl": "https://picsum.photos/seed/60/150"
    },
    {
        "albumId": 2,
        "id": 61,
        "title": "quia minus sed eveniet accusantium incidunt beatae odio",
        "url": "https://picsum.photos/seed/61/600",
        "thumbnailUrl": "https://picsum.photos/seed/61/150"
    },
    {
        "albumId": 2,
        "id": 62,
        "title": "dolorem cumque quo nihil inventore enim",
        "url": "https://picsum.photos/seed/62/600",
        "thumbnailUrl": "https://picsum.photos/seed/62/150"
    },
    {
        "albumId": 2,
        "id": 63,
        "title": "facere animi autem quod dolor",
        "url": "https://picsum.photos/seed/63/600",
        "thumbnailUrl": "https://picsum.photos/seed/63/150"
    },
    {
        "albumId": 2,
        "id": 64,
        "title": "doloremque culpa quia",
        "url": "https://picsum.photos/seed/64/600",
        "thumbnailUrl": "https://picsum.photos/seed/64/150"
    },
    {
        "albumId": 2,
        "id": 65,
        "title": "sed voluptatum enim eaque cumque qui sunt",
        "url": "https://picsum.photos/seed/65/600",
        "thumbnailUrl": "https://picsum.photos/seed/65/150"
    },
    {
        "albumId": 2,
        "id": 66,
        "title": "provident rerum voluptatem illo asperiores qui maiores",
        "url": "https://picsum.photos/seed/66/600",
        "thumbnailUrl": "https://picsum.photos/seed/66/150"
    },
    {
        "albumId": 2,
        "id": 67,
        "title": "veritatis labore ipsum unde aut quam dolores",
        "url": "https://picsum.photos/seed/67/600",
        "thumbnailUrl": "https://picsum.photos/seed/67/150"
    },
    {
        "albumId": 2,
        "id": 68,
        "title": "architecto aut quod qui ullam vitae expedita delectus",
        "url": "https://picsum.photos/seed/68/600",
        "thumbnailUrl": "https://picsum.photos/seed/68/150"
    },
    {
        "albumId": 2,
        "id": 69,
        "title": "et autem dolores aut porro est qui",
        "url": "https://picsum.photos/seed/69/600",
        "thumbnailUrl": "https://picsum.photos/seed/69/150"
    },
    {
        "albumId": 2,
        "id": 70,
        "title": "quam quos dolor eum ea in",
        "url": "https://picsum.photos/seed/70/600",
        "thumbnailUrl": "https://picsum.photos/seed/70/150"
    },
    {
        "albumId": 2,
        "id": 71,
        "title": "illo qui vel laboriosam vel fugit deserunt",
        "url": "https://picsum.photos/seed/71/600",
        "thumbnailUrl": "https://picsum.photos/seed/71/150"
    },
    {
        "albumId": 2,
        "id": 72,
        "title": "iusto sint enim nesciunt facilis exercitationem",
        "url": "https://picsum.photos/seed/72/600",
        "thumbnailUrl": "https://picsum.photos/seed/72/150"
    },
    {
        "albumId": 2,
        "id": 73,
        "title": "rerum exercitationem libero dolor",
        "url": "https://picsum.photos/seed/73/600",
        "thumbnailUrl": "https://picsum.photos/seed/73/150"
    },
    {
        "albumId": 2,
        "id": 74,
        "title": "eligendi quas consequatur aut consequuntur",
        "url": "https://picsum.photos/seed/74/600",
        "thumbnailUrl": "https://picsum.photos/seed/74/150"
    },
    {
        "albumId": 2,
        "id": 75,
        "title": "aut magni quibusdam cupiditate ea",
        "url": "https://picsum.photos/seed/75/600",
        "thumbnailUrl": "https://picsum.photos/seed/75/150"
    },
    {
        "albumId": 2,
        "id": 76,
        "title": "magni nulla et dolores",
        "url": "https://picsum.photos/seed/76/600",
        "thumbnailUrl": "https://picsum.photos/seed/76/150"
    },
    {
        "albumId": 2,
        "id": 77,
        "title": "ipsum consequatur vel omnis mollitia repellat dolores quasi",
        "url": "https://picsum.photos/seed/77/600",
        "thumbnailUrl": "https://picsum.photos/seed/77/150"
    },
    {
        "albumId": 2,
        "id": 78,
        "title": "aperiam aut est amet tenetur et dolorem",
        "url": "https://picsum.photos/seed/78/600",
        "thumbnailUrl": "https://picsum.photos/seed/78/150"
    },
    {
        "albumId": 2,
        "id": 79,
        "title": "est vel et laboriosam quo aspernatur distinctio molestiae",
        "url": "https://picsum.photos/seed/79/600",
        "thumbnailUrl": "https://picsum.photos/seed/79/150"
    },
    {
        "albumId": 2,
        "id": 80,
        "title": "et corrupti nihil cumque",
        "url": "https://picsum.photos/seed/80/600",
        "thumbnailUrl": "https://picsum.photos/seed/80/150"
    },
    {
        "albumId": 2,
        "id": 81,
        "title": "error magni fugiat dolorem impedit molestiae illo ullam debitis",
        "url": "https://picsum.photos/seed/81/600",
        "thumbnailUrl": "https://picsum.photos/seed/81/150"
    },
    {
        "albumId": 2,
        "id": 82,
        "title": "voluptate voluptas molestias vitae illo iusto",
        "url": "https://picsum.photos/seed/82/600",
        "thumbnailUrl": "https://picsum.photos/seed/82/150"
    },
    {
        "albumId": 2,
        "id": 83,
        "title": "quia quasi enim voluptatem repellat sit sint",
        "url": "https://picsum.photos/seed/83/600",
        "thumbnailUrl": "https://picsum.photos/seed/83/150"
    },
    {
        "albumId": 2,
        "id": 84,
        "title": "aliquam dolorem ut modi ratione et assumenda impedit",
        "url": "https://picsum.photos/seed/84/600",
        "thumbnailUrl": "https://picsum.photos/seed/84/150"
    },
    {
        "albumId": 2,
        "id": 85,
        "title": "ullam delectus architecto sint error",
        "url": "https://picsum.photos/seed/85/600",
        "thumbnailUrl": "https://picsum.photos/seed/85/150"
    },
    {
        "albumId": 2,
        "id": 86,
        "title": "qui vel ut odio consequuntur",
        "url": "https://picsum.photos/seed/86/600",
        "thumbnailUrl": "https://picsum.photos/seed/86/150"
    },
    {
        "albumId": 2,
        "id": 87,
        "title": "eos nihil sunt accusantium omnis",
        "url": "https://picsum.photos/seed/87/600",
        "thumbnailUrl": "https://picsum.photos/seed/87/150"
    },
    {
        "albumId": 2,
        "id": 88,
        "title": "inventore veritatis magnam enim quasi",
        "url": "https://picsum.photos/seed/88/600",
        "thumbnailUrl": "https://picsum.photos/seed/88/150"
    },
    {
        "albumId": 2,
        "id": 89,
        "title": "id at cum incidunt nulla dolor vero tenetur",
        "url": "https://picsum.photos/seed/89/600",
        "thumbnailUrl": "https://picsum.photos/seed/89/150"
    },
    {
        "albumId": 2,
        "id": 90,
        "title": "et quae eligendi vitae maxime in",
        "url": "https://picsum.photos/seed/90/600",
        "thumbnailUrl": "https://picsum.photos/seed/90/150"
    },
    {
        "albumId": 2,
        "id": 91,
        "title": "sunt quo laborum commodi porro consequatur nam delectus et",
        "url": "https://picsum.photos/seed/91/600",
        "thumbnailUrl": "https://picsum.photos/seed/91/150"
    },
    {
        "albumId": 2,
        "id": 92,
        "title": "quod non quae",
        "url": "https://picsum.photos/seed/92/600",
        "thumbnailUrl": "https://picsum.photos/seed/92/150"
    },
    {
        "albumId": 2,
        "id": 93,
        "title": "molestias et aliquam natus repellendus accusamus dolore",
        "url": "https://picsum.photos/seed/93/600",
        "thumbnailUrl": "https://picsum.photos/seed/93/150"
    },
    {
        "albumId": 2,
        "id": 94,
        "title": "et quisquam aspernatur",
        "url": "https://picsum.photos/seed/94/600",
        "thumbnailUrl": "https://picsum.photos/seed/94/150"
    },
    {
        "albumId": 2,
        "id": 95,
        "title": "magni odio non",
        "url": "https://picsum.photos/seed/95/600",
        "thumbnailUrl": "https://picsum.photos/seed/95/150"
    },
    {
        "albumId": 2,
        "id": 96,
        "title": "dolore esse a in eos sed",
        "url": "https://picsum.photos/seed/96/600",
        "thumbnailUrl": "https://picsum.photos/seed/96/150"
    },
    {
        "albumId": 2,
        "id": 97,
        "title": "labore magnam officiis nemo et",
        "url": "https://picsum.photos/seed/97/600",
        "thumbnailUrl": "https://picsum.photos/seed/97/150"
    },
    {
        "albumId": 2,
        "id": 98,
        "title": "sed commodi libero id nesciunt modi vitae",
        "url": "https://picsum.photos/seed/98/600",
        "thumbnailUrl": "https://picsum.photos/seed/98/150"
    },
    {
        "albumId": 2,
        "id": 99,
        "title": "magnam dolor sed enim vel optio consequuntur",
        "url": "https://picsum.photos/seed/99/600",
        "thumbnailUrl": "https://picsum.photos/seed/99/150"
    },
    {
        "albumId": 2,
        "id": 100,
        "title": "et qui rerum",
        "url": "https://picsum.photos/seed/100/600",
        "thumbnailUrl": "https://picsum.photos/seed/100/150"
    }
]


const createMainPage = () => {
    const main = document.createElement("main")

    const randomImagesCount = document.createElement("h1")
    randomImagesCount.textContent = "Images Counts: " + randomImages.length

    document.body.appendChild(randomImagesCount)

    for (let i = 0; i < randomImages.length; i++) {
        const card = document.createElement("div")
        card.classList.add("card")

        const cardImage = document.createElement("img")
        cardImage.classList.add("cardImage"),
        cardImage.src = randomImages[i].url
        cardImage.loading = "lazy"

        const cardTitle = document.createElement("p")
        cardTitle.textContent = randomImages[i].title

        const cardButton = document.createElement("button")
        cardButton.textContent = "hide"
        cardButton.classList.add("cardButton")
        cardButton.addEventListener("click", (e) => {
            if (e.ctrlKey) {
                const selectedId = randomImages[i].id;
                randomImages = randomImages.filter(image => image.id !== selectedId)
                randomImagesCount.textContent = "Images Counts: " + randomImages.length;
                card.remove()
            } else {
                card.classList.toggle("hiddenCard")
            }
        })

        card.appendChild(cardImage)
        card.appendChild(cardTitle)
        card.appendChild(cardButton)

        main.appendChild(card)
    }
    document.body.appendChild(main)
}
createMainPage()