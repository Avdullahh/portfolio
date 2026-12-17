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
import Video from './Video.astro';
import FigureGrid from './FigureGrid.astro';
import Tabs from './Tabs.astro';
import Tab from './Tab.astro';
import Steps from './Steps.astro';
import Step from './Step.astro';
import Slides from './Slides.astro';
import Brief from './Brief.astro';
import Recommendation from './Recommendation.astro';
import Matrix from './Matrix.astro';
import Legend from './Legend.astro';
import Bars from './Bars.astro';
import Costs from './Costs.astro';
import Split from './Split.astro';
import Flow from './Flow.astro';
import Fixes from './Fixes.astro';
import Schema from './Schema.astro';
import SchemaTable from './SchemaTable.astro';
import ErrorChip from './ErrorChip.astro';
import Tags from './Tags.astro';
import Finding from './Finding.astro';
import Note from './Note.astro';
import Dashboard from './Dashboard.astro';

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
  Video,
  FigureGrid,
  Tabs,
  Tab,
  Steps,
  Step,
  Slides,
  Brief,
  Recommendation,
  Matrix,
  Legend,
  Bars,
  Costs,
  Split,
  Flow,
  Fixes,
  Schema,
  SchemaTable,
  ErrorChip,
  Tags,
  Finding,
  Note,
  Dashboard,
};
