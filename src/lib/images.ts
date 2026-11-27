/** Unsplash placeholder helper. Swap for backend media URLs later. */
export function unsplash(id: string, width = 1400): string {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=80`;
}

export const IMG = {
  nyCheesecake: unsplash("1524351199678-941a58a3df50"),
  blueberryCheesecake: unsplash("1533134242443-d4fd215305ad"),
  blueberryCheesecake2: unsplash("1567171466295-4afa63d45416"),
  strawberryMousse: unsplash("1611293388250-580b08c4a145"),
  lemonTart: unsplash("1519915028121-7d3463d20b13"),
  berryCake: unsplash("1559620192-032c4bc4674e"),
  strawberryLayer: unsplash("1565958011703-44f9829ba187"),
  chocolateCake: unsplash("1578985545062-69928b1d9587"),
  chocolateDrip: unsplash("1602351447937-745cb720612f"),
  weddingCake: unsplash("1535141192574-5d4897c12636"),
  ombreCake: unsplash("1586985289688-ca3cf47d3e6e"),
  rainbowCake: unsplash("1464349095431-e9a21285b5f3"),
  pinkDrip: unsplash("1621303837174-89787a7d4729"),
  orangeMousse: unsplash("1542826438-bd32f43d626f"),
  oreoCake: unsplash("1557925923-cd4648e211a0"),
  cupcakesRow: unsplash("1486427944299-d1955d23e34d"),
  chocoCupcakes: unsplash("1550617931-e17a7b70dce2"),
  pinkCupcakes: unsplash("1563729784474-d77dbb933a9e"),
  lemonCupcake: unsplash("1576618148400-f54bed99fcfd"),
  mintCupcake: unsplash("1587668178277-295251f900ce"),
  oreoCupcakes: unsplash("1612203985729-70726954388c"),
  redVelvetCupcake: unsplash("1614707267537-b85aaf00c4b7"),
  pannaCotta: unsplash("1488477181946-6428a0291777"),
  tiramisu: unsplash("1571877227200-a0d98ea607e9"),
  fondant: unsplash("1541783245831-57d6fb0926d3"),
  brownies: unsplash("1606313564200-e75d5e30476c"),
  chocolatePieces: unsplash("1606312619070-d48b4c652a52"),
  coffeeCups: unsplash("1495474472287-4d71bcdd2085"),
  coffeeTable: unsplash("1509042239860-f550ce710b93"),
  matcha: unsplash("1515823064-d6e0c04616a7"),
  icedTea: unsplash("1556679343-c7306c1976bc"),
} as const;
