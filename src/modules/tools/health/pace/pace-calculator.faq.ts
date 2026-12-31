import type { FaqItem } from '../../../../shared/types/faq.js'
import { aiTransparencyFaq } from '../../../../shared/data/faq.js'

export const paceCalculatorFaq: FaqItem[] = [
  {
    question: 'Jak běžecká kalkulačka funguje?',
    answer:
      'Tempo, čas a vzdálenost spolu přímo souvisí, takže když znáte libovolné dvě hodnoty, třetí se dá dopočítat. Vyberte formulář podle toho, co chcete zjistit: tempo (zadáte čas a vzdálenost), čas (zadáte tempo a vzdálenost) nebo vzdálenost (zadáte čas a tempo). Ke každému výsledku kalkulačka ukáže i rychlost v různých jednotkách a odhad času na typických tratích.',
  },
  {
    question: 'V jakém formátu mám zadat čas a tempo?',
    answer:
      'Čas zadejte jako hh:mm:ss, mm:ss nebo jen v sekundách, například 1:23:45, 45:07 nebo 90. Tempo se zadává jako minuty a sekundy na kilometr, například 4:30. Úvodní nuly psát nemusíte, tudíž 5:3 se zaznamená jako 5 minut a 3 sekundy. Vzdálenost zadejte v kilometrech, desetinnou čárkou i tečkou, kalkulačka zvládne obojí.',
  },
  {
    question: 'Jaký je rozdíl mezi tempem a rychlostí?',
    answer:
      'Tempo vám říká, jak dlouho potrvá uběhnout jeden kilometr, například 5:00 min/km. Rychlost naopak říká, kolik kilometrů uběhnete za hodinu, například 12 km/h. Obě hodnoty popisují to stejné, pouze opačně: rychlost v km/h získáte, když vydělíte 60 tempem v minutách. Běžci obvykle používají tempo, protože se s ním lépe plánuje trénink i závod.',
  },
  {
    question: 'Jak přesné jsou předpokládané časy na tratích?',
    answer:
      'Předpokládané časy počítají s tím, že stejné tempo udržíte po celou trať. Jde tedy o přímý přepočet, ne o přesnou předpověď výkonu. Na delších tratích se tempo kvůli únavě obvykle zpomaluje, takže tempo z 5 km většinou na maraton nelze udržet. Odhad berte jako orientační horní hranici, ne jako cílový čas.',
  },
  {
    question: 'Jak dlouhý je maraton a půlmaraton?',
    answer:
      'Maraton měří přesně 42,195 km a půlmaraton polovinu, tedy 21,0975 km. Délku maratonu se ustanovila v roce 1921 mezinárodní atletickou federací, dnešní {link}. Kalkulačka obě vzdálenosti nabízí jako rychlou volbu pod polem pro vzdálenost.',
    link: {
      text: 'World Athletics',
      url: 'https://worldathletics.org/disciplines/road-running/marathon',
    },
  },
  {
    question: 'Proč se mi tempo z kalkulačky liší od tempa v hodinkách?',
    answer:
      'Sportovní hodinky a aplikace měří vzdálenost pomocí GPS, která může být nepřesná, hlavně mezi budovami, v lese nebo v zatáčkách. Na závodech je navíc trať změřena po nejkratší možné stopě, kterou běžec v praxi skoro nikdy neběží, takže hodinky obvykle ukážou o něco delší vzdálenost. Kalkulačka počítá přesně s hodnotami, které zadáte.',
  },
  {
    question: 'Mohu kalkulačku použít i pro chůzi nebo jízdu na kole?',
    answer:
      'Ano, výpočet funguje pro jakýkoli pohyb, kde znáte čas a vzdálenost. U chůze je tempo obvykle kolem 10 až 12 minut na kilometr. U jízdy na kole se víc hodí rychlost v km/h, kterou kalkulačka zobrazí vedle tempa.',
  },
  {
    question: 'Jsou moje data v bezpečí?',
    answer:
      'Zadané hodnoty se nikam neukládají ani neodesílají třetím stranám. Výpočet probíhá na serveru výhradně pro zobrazení výsledku a data jsou po zpracování okamžitě zahozena.',
  },
  aiTransparencyFaq,
]
