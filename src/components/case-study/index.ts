/**
 * The blocks a case-study content file can use WITHOUT importing them.
 * ProjectPage passes this map to the MDX <Content components={...} />.
 * To add a block: create the .astro file in this folder and add it here.
 */
import Section from './Section.astro';
import Stats from './Stats.astro';
import Stat from './Stat.astro';
import Chips from './Chips.astro';
import Cards from './Cards.astro';
import Card from './Card.astro';
import Checklist from './Checklist.astro';
import Callout from './Callout.astro';
import Figure from './Figure.astro';
import FigureGrid from './FigureGrid.astro';
import Tabs from './Tabs.astro';
import Tab from './Tab.astro';

export const caseStudyComponents = {
  Section,
  Stats,
  Stat,
  Chips,
  Cards,
  Card,
  Checklist,
  Callout,
  Figure,
  FigureGrid,
  Tabs,
  Tab,
};
