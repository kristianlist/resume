<script lang="ts">
  import { P } from 'flowbite-svelte';
  import { Timeline, TimelineGroup, TimelineItem } from '../components/timeline';
  import { getTranslate } from '@tolgee/svelte';

  const { t } = getTranslate();

  const title = 'GolfBox A/S';
</script>

<TimelineGroup {title}>
  <!-- description-v2 replaces golfbox.description, which said "næsten 10 år siden".
       The default renders until the key exists in Tolgee. -->
  <P class="mb-8">
    {$t(
      'golfbox.description-v2',
      'Jeg har i min tid hos GolfBox haft mange forskellige roller, og har været med til at præge både de teknologiske valg og den organisatoriske retning. Fra start af har jeg været nysgerrig og interesseret i at lære nyt. Det har gjort, at jeg i dag har fået tildelt meget ansvar og er en aktiv del af udviklingen af alle softwareløsninger i GolfBox, både interne og eksterne. De teknologiske rammer for webudvikling er i dag et helt andet sted, end da jeg startede. Det er spændende at gøre nye landvindinger og udvikle løsninger med teknologi, der ikke fandtes tidligere.'
    )}
  </P>
  <Timeline>
    <!-- $t defaults render until these keys exist in Tolgee. The *-past keys replace
         head-of-project-management.part1/part4, which were written in the present tense. -->
    <TimelineItem
      title="Senior System Engineer"
      from={new Date(2024, 3)}
      to={null}
      skills={['C#', '.NET', 'SQL', 'Svelte', 'Git', 'Bitbucket', 'Claude Code', 'GitHub Copilot']}
    >
      <P weight="light" class="mb-2 whitespace-pre-wrap text-gray-700 dark:text-gray-200">
        {$t(
          'golfbox.senior-system-engineer-2024.part1',
          'I dag er jeg alene om ProPlanner, det system jeg i sin tid var med til at bygge fra bunden. Jeg tegner arkitekturen og skriver koden, og lige nu lægger jeg planen for produktets næste store skridt: en migrering fra et ældre postback-website til en moderne API + SPA-løsning med OAuth.'
        )}
      </P>
      <P weight="light" class="mb-2 whitespace-pre-wrap text-gray-700 dark:text-gray-200">
        {$t(
          'golfbox.senior-system-engineer-2024.part2',
          'At én udvikler kan bære et helt produkt, handler meget om måden, jeg arbejder på. Min hverdag foregår i Claude Desktop med mit eget setup af skills og plugins til Claude Code, der sammen med automatiske tests kan arbejde sig igennem opgaver næsten uden opsyn, mens GitHub Copilot står for code review. Når jeg skal sætte mig ind i en ukendt kodebase eller vende arkitekturen for migreringen, er AI min sparringspartner, og det giver mig overskud til også at følge med i vores interne frameworks og et par af de andre produkter.'
        )}
      </P>
      <P weight="light" class="whitespace-pre-wrap text-gray-700 dark:text-gray-200">
        {$t(
          'golfbox.senior-system-engineer-2024.part3',
          'Jeg bruger også tid på det, der gør hverdagen lettere for alle: Sammen med vores grafiker og teamet i Vietnam har jeg bygget et fælles Svelte UI-bibliotek, og jeg har ryddet op i vores Bitbucket-miljø.'
        )}
      </P>
    </TimelineItem>

    <TimelineItem
      title="Head of Project Management"
      from={new Date(2021, 7)}
      to={new Date(2024, 7)}
      skills={['C#', 'SQL', 'Excel', 'Git', 'Jira', 'Node.js', 'SvelteKit', 'Tailwindcss', 'NPM']}
    >
      <P weight="light" class="mb-2 whitespace-pre-wrap text-gray-700 dark:text-gray-200">
        {$t(
          'golfbox.head-of-project-management.part1-past',
          'Jeg havde det overordnede ansvar for projektstyring i samarbejde med vores CTO og tech leads på de enkelte produkter, og var selv tech lead på ProPlanner.\nI det daglige havde jeg stadig de samme opgaver og ansvarsområder som tidligere, men med en lavere kapacitet.\nJeg var i perioden også med til at afholde interne ansættelsessamtaler for udviklere.'
        )}
      </P>
      <P weight="light" class="mb-2 whitespace-pre-wrap text-gray-700 dark:text-gray-200">
        {$t('golfbox.head-of-project-management.part2')}
      </P>
      <P weight="light" class="mb-2 whitespace-pre-wrap text-gray-700 dark:text-gray-200">
        {$t('golfbox.head-of-project-management.part3')}
      </P>
      <P weight="light" class="whitespace-pre-wrap text-gray-700 dark:text-gray-200">
        {$t(
          'golfbox.head-of-project-management.part4-past',
          'Jeg havde desuden til opgave at understøtte udviklere hos vores outsourcing-partner og løbende sikre, at tech stacken blev anvendt korrekt, og at best practices blev efterlevet.\nSideløbende startede jeg et komponentbibliotek i SvelteKit som proof of concept, med det formål at blive brugt til al fremtidig UI-udvikling i GolfBox.'
        )}
      </P>
    </TimelineItem>

    <TimelineItem
      title="Technical Product Manager - ProPlanner"
      from={new Date(2019, 11)}
      to={new Date(2021, 7)}
      skills={['C#', 'ASP.NET', 'JavaScript', 'HTML', 'CSS', 'SQL', 'Redmine']}
    >
      <P weight="light" class="mb-2 whitespace-pre-wrap text-gray-700 dark:text-gray-200">
        {$t('golfbox.technical-product-manager.part1')}
      </P>

      <P weight="light" class="whitespace-pre-wrap text-gray-700 dark:text-gray-200">
        {$t('golfbox.technical-product-manager.part2')}
      </P>
    </TimelineItem>

    <TimelineItem
      title="Senior System Engineer"
      from={new Date(2018, 4)}
      to={new Date(2019, 11)}
      skills={['C#', 'ASP.NET', 'JavaScript', 'HTML', 'CSS', 'SQL', 'Git', 'Gulp']}
    >
      <P weight="light" class="mb-2 whitespace-pre-wrap text-gray-700 dark:text-gray-200">
        {$t('golfbox.senior-system-engineer.part1')}
      </P>
      <P weight="light" class="whitespace-pre-wrap text-gray-700 dark:text-gray-200">
        {$t('golfbox.senior-system-engineer.part2')}
      </P>
    </TimelineItem>

    <TimelineItem
      title="System Engineer"
      from={new Date(2014, 9)}
      to={new Date(2018, 4)}
      skills={['C#', 'ASP.NET', 'JavaScript', 'HTML', 'CSS', 'SQL']}
    >
      <P weight="light" class="mb-2 whitespace-pre-wrap text-gray-700 dark:text-gray-200">
        {$t('golfbox.system-engineer.part1')}
      </P>
      <P weight="light" class="whitespace-pre-wrap text-gray-700 dark:text-gray-200">
        {$t('golfbox.system-engineer.part2')}
      </P>
    </TimelineItem>
  </Timeline>
</TimelineGroup>
