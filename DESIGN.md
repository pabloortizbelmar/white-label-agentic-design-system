# White label - agentic design system

Generated from tokens/ and contracts/. Do not edit.

## Color roles

- `--wl-surface-page`
- `--wl-surface-card`
- `--wl-surface-soft`
- `--wl-text-primary`
- `--wl-text-secondary`
- `--wl-text-on-brand`
- `--wl-text-on-danger`
- `--wl-line-soft`
- `--wl-line-control`
- `--wl-brand-solid`
- `--wl-brand-hover`
- `--wl-brand-soft`
- `--wl-brand-on-soft`
- `--wl-success-text`
- `--wl-success-soft`
- `--wl-warning-text`
- `--wl-warning-soft`
- `--wl-error-text`
- `--wl-error-soft`
- `--wl-focus`

## Pieces

### Card

Groups what belongs to one topic. _agent can ask for it._

- Use: When a view holds two or more topics.
- Not: To set a single idea apart. → use Column
- Accessibility: With a title, it is a named region.

Props:

- `title` (text): The topic, in a few words.
- `children` (children; required): The pieces inside.

### Column

Stacks pieces top to bottom, in reading order. _agent can ask for it._

- Use: For almost any answer: the answer first, the evidence after.
- Not: When two pieces are compared at a glance. → use Row
- Accessibility: Visual order matches document order.

Props:

- `children` (children; required): The pieces inside.
- `spacing` (enum; sm | md | lg; default md): Space between pieces.

### Divider

A line between two consecutive topics. _agent can ask for it._

- Use: When space alone does not separate enough.
- Not: Between every piece of a list. → use Column
- Accessibility: Decorative: not announced.

### Row

Places pieces side by side; on narrow screens it becomes a column. _agent can ask for it._

- Use: For two or three pieces of equal weight.
- Not: For a row of figures. → use KpiStrip
- Accessibility: Keeps reading order when it narrows.

Props:

- `children` (children; required): The pieces inside.
- `spacing` (enum; sm | md | lg; default md): Space between pieces.

### Icon

A drawing that goes with a word. _only the app shows it._

- Use: To recognize faster an action that already has a name.
- Not: As the only sign of a state. → use StatusTag
- Accessibility: Without label it is hidden from screen readers.

Props:

- `name` (enum; arrow-right | arrow-up | bike | bookmark | check | chevron-down | chevron-left | chevron-right | close | edit | external | info | minus | plus | refresh | search | settings | stop | trash | undo | warning; required): The drawing, from a closed set.
- `size` (enum; sm | md | lg; default md): 16, 20 or 24 px.
- `label` (string): Only when there is no text next to it.

### Link

Goes somewhere else. _only the app shows it._

- Use: To go to a page.
- Not: To do something on this page. → use Button
- Accessibility: Always underlined; if it leaves the site, it says so.

Props:

- `label` (string; required): Where it goes.
- `href` (string; required): The address.
- `external` (boolean; default false): Opens another site and says so.

### StatusTag

The state of one thing, in a word. _agent can ask for it._

- Use: When the state changes what someone should do.
- Not: To count or filter. → use Selector
- Accessibility: Color never stands alone: there is always a word.

Props:

- `label` (text; required): The state, in words.
- `tone` (enum; neutral | success | warning | error; default neutral): Normal goes in neutral.

### Text

A title, an explanation or a note. _agent can ask for it._

- Use: To answer in words before showing data.
- Not: For a figure that must be seen first. → use MetricCard
- Accessibility: title and subtitle are real headings.

Props:

- `text` (text; required): What is read.
- `variant` (enum; title | subtitle | body | caption; default body): The role of the text, not its size.

### Button

Does something, and says what. _agent can ask for it._

- Use: For an action people understand without reading anything else.
- Not: To change data from an agent answer. → use Proposal
- Not: To go to another page. → use Link
- Accessibility: Stays focusable while working, and announces it.

Props:

- `label` (text; required): Verb and object.
- `variant` (enum; primary | secondary | ghost | danger; default primary): One primary per view.
- `size` (enum; sm | md | lg; default md; react): 36, 44 or 52 px tall.
- `iconStart` (icon; react): Drawing before the text.
- `busy` (boolean; default false; react): Working: takes no other press.
- `disabled` (boolean; default false; react): With the reason written next to it.
- `action` (action; required; agent): An action from the closed list.
- `onClick` (callback; react): What happens when pressed.

### IconButton

A familiar action with no visible text. _only the app shows it._

- Use: To close, remove or search, where the drawing is enough.
- Not: When someone might wonder what it does. → use Button
- Accessibility: The name is mandatory.

Props:

- `label` (string; required): The name that is announced.
- `icon` (icon; required): The drawing.
- `size` (enum; sm | md | lg; default md): 36, 44 or 52 px.
- `disabled` (boolean; default false): Not available.
- `onClick` (callback): What happens when pressed.

### Checkbox

Yes or no, about one thing. _only the app shows it._

- Use: For options that do not depend on each other.
- Not: To choose one of several. → use Selector
- Accessibility: The text can be pressed too.

Props:

- `label` (string; required): What is accepted or turned on.
- `checked` (boolean; required): Checked.
- `onChange` (callback; required): Receives the new value.
- `hint` (string): A clarification.
- `disabled` (boolean; default false): Not available.

### Selector

Choose one of a few options. _only the app shows it._

- Use: When seeing the options helps decide.
- Not: To turn something on or off. → use Checkbox
- Accessibility: segmented is made of real radios: arrows to move.

Props:

- `label` (string; required): What is being chosen.
- `options` (list; required): Value and text of each option.
- `value` (string; required): The chosen one.
- `onChange` (callback; required): Receives the chosen value.
- `variant` (enum; segmented | menu; default segmented): segmented up to four; menu beyond.
- `hideLabel` (boolean; default false): Hides the label visually, not from readers.

### TextInput

A short written answer. _only the app shows it._

- Use: For something only the person knows.
- Not: With six options or fewer. → use Selector
- Not: To talk to the agent. → use Composer
- Accessibility: The label is always visible; the error is tied to the field.

Props:

- `label` (string; required): What is asked.
- `value` (string; required): The current text.
- `onChange` (callback; required): Receives the new text.
- `type` (enum; text | email | search | number; default text): Chooses the phone keyboard.
- `placeholder` (string): An example, never the label.
- `hint` (string): Help before typing.
- `error` (string): What to fix.
- `required` (boolean; default false): Must be filled in.
- `disabled` (boolean; default false): Not available.

### Chart

One series: how it changes or how it compares. _agent can ask for it._

- Use: When the shape says more than the figures.
- Use: To compare parts of a whole, as bars: length compares better than angle.
- Not: When the exact value matters. → use DataTable
- Accessibility: Carries the same information as a table, one press away.

Props:

- `title` (text; required): What you are looking at.
- `kind` (enum; line | bar; required): line for time; bar to compare.
- `data` (rows; required): The rows.
- `xKey` (key; required): The category column.
- `yKey` (key; required): The figures column.
- `summary` (text; required): The takeaway, in one sentence.

### DataTable

Rows to compare exactly. _agent can ask for it._

- Use: When someone will look for a specific value.
- Not: With a single row. → use KpiStrip
- Accessibility: Scrolls inside its frame, keyboard included.

Props:

- `caption` (text; required): What the table shows.
- `columns` (columns; required): Key, text and format of each column.
- `rows` (rows; required): The rows.

### KpiStrip

Two to four figures read together. _agent can ask for it._

- Use: For “how are we doing?”.
- Not: With five figures or more. → use DataTable
- Accessibility: It is a list: readers say how many there are.

Props:

- `children` (children; required): MetricCard only.

### MetricCard

One figure with its unit and what it is compared to. _agent can ask for it._

- Use: When a single figure answers the question.
- Not: To see how it changed over time. → use Chart
- Accessibility: The figure and its label are read together.

Props:

- `label` (text; required): What it measures, with its unit.
- `value` (value; required): The figure, already formatted.
- `delta` (value): The change.
- `comparison` (text): What it is compared to.
- `tone` (enum; neutral | success | error; default neutral): Whether the change is good or bad.

### SourceNote

Where the figures come from and when. _agent can ask for it._

- Use: Whenever an answer shows figures.
- Not: To explain the answer. → use Text
- Accessibility: It is plain text, not a tooltip.

Props:

- `source` (text; required): The system or report.
- `period` (text): Which days it covers.
- `updatedAt` (value): The last update.

### Branches

The versions of one message, without losing any. _only the app shows it._

- Use: When the person edits a question or asks for another answer and wants to keep the previous one.
- Not: To take a whole piece of work back. → use Checkpoint
- Not: To choose between different options. → use Selector
- Accessibility: On change, screen readers hear which version is shown.

Props:

- `label` (string; required): What is being compared.
- `count` (number; required): How many versions there are.
- `index` (number; required): The visible version, from 0.
- `onSelect` (callback; required; react): The version to be seen.
- `children` (children; required): The visible version.

### ChatMessage

What each side said. _only the app shows it._

- Use: In every conversation, in order.
- Not: To say that something was saved. → use Toast
- Accessibility: Says who is speaking even if not visible.

Props:

- `from` (enum; user | agent; required): The person gets a bubble; the agent does not.
- `children` (children; required): Text or an answer made of pieces.

### Checkpoint

A saved point of the work you can go back to. _only the app shows it._

- Use: Before the agent changes several things at once.
- Not: To undo a single approved change. → use Proposal
- Not: To compare versions of a message. → use Branches
- Accessibility: The button is the same before and after: focus is not lost.

Props:

- `label` (string; required): What was there at that point.
- `detail` (string): When it was saved or what it includes.
- `status` (enum; saved | restored; default saved): Whether the work went back to this point.
- `onRestore` (callback; required; react): Goes back to this point.
- `onRedo` (callback; react): Brings back what came after.

### CitedText

An answer where each claim shows where it comes from. _only the app shows it._

- Use: When the person will decide with the answer and needs to check it.
- Not: When everything comes from a single source. → use SourceNote
- Not: To list sources without tying them to a sentence. → use SourceList
- Accessibility: Each number is a button that says the name of its source.
- Accessibility: A citation with no known source is not drawn.

Props:

- `parts` (list; required): The text in parts; `cite` holds the ids of its sources.
- `sources` (list; required): The sources, in the order they are numbered.

### Composer

The field where people write to the agent. _only the app shows it._

- Use: One per conversation, always in the same place.
- Not: To ask for a value with a fixed shape. → use TextInput
- Accessibility: Enter sends, Shift+Enter breaks the line, and ideas stop on focus. After sending or stopping, focus returns to the field.

Props:

- `label` (string; required): The name of the field.
- `ideas` (list): Examples that rotate while it is empty.
- `busy` (boolean; default false): The agent is working: the button stops it.
- `onSend` (callback; required): Receives the text.
- `onStop` (callback): Stops the answer.

### Followups

Up to three questions to go on. _agent can ask for it._

- Use: At the end of an answer, if there is a natural next step.
- Not: For an action that changes data. → use Proposal
- Accessibility: They are buttons inside a named list.

Props:

- `items` (texts; required): Short questions, worded the way the person would.
- `onSelect` (callback; react): Receives the chosen question.

### Memory

What the agent remembers about you, to correct it or forget it. _only the app shows it._

- Use: When the agent keeps data between conversations.
- Not: To show where an answer comes from. → use SourceList
- Accessibility: Forgetting can be undone, and focus moves to that button.

Props:

- `items` (list; required): The memories. With `forgotten` it shows crossed out and can be undone.
- `onEdit` (callback; required; react): Saves the corrected text.
- `onForget` (callback; required; react): Forgets a memory.
- `onUndo` (callback; required; react): Brings back a forgotten memory.

### MessageQueue

What you wrote while the agent was working, waiting for its turn. _only the app shows it._

- Use: When the person can keep writing while the agent answers.
- Not: To suggest questions. → use Followups
- Accessibility: When a message is removed or sent, focus goes back to the title of the queue.
- Accessibility: With an empty queue the piece disappears: the app moves focus to the text field.
- Accessibility: Everything is done with buttons, no dragging.

Props:

- `messages` (list; required): The messages, in the order they will be sent.
- `onRemove` (callback; required; react): Removes a message.
- `onEdit` (callback; react): Saves the corrected text.
- `onMoveUp` (callback; react): Moves a message one place up.
- `onSendNow` (callback; react): Stops the current work and sends this message.

### Plan

The steps the agent will follow and where it is now. _only the app shows it._

- Use: When the work has several named steps and it helps to see them before starting.
- Not: For loose tasks that are added along the way. → use TaskList
- Not: To ask permission to change data. → use Proposal
- Accessibility: The status of each step is written, not only drawn.
- Accessibility: Folds itself when done, unless you have already touched it.

Props:

- `title` (string; required): What it sets out to achieve.
- `steps` (list; required): The steps, in order, with their real status.
- `drafting` (boolean; default false): The plan is still being written.

### Proposal

A change that only happens if the person approves it. _agent can ask for it._

- Use: Whenever the agent wants to change data.
- Not: For something that changes nothing. → use Button
- Accessibility: When resolved, the result is announced and focus is not lost.

Props:

- `title` (text; required): What will change.
- `reason` (text; required): Why it is proposed.
- `changes` (changes; required): One to five changes, with before and after. All or none.
- `proposalId` (id; required): A proposal the app already registered. What is shown and applied is that record.
- `applyAction` (action; required; agent): apply_proposal.
- `dismissAction` (action; required; agent): dismiss_proposal.
- `status` (enum; pending | applying | applied | dismissed | undone | error; default pending; react): Set by the app, never by the agent.
- `onApply` (callback; react): The person approved.
- `onDismiss` (callback; react): The person said not now.
- `onUndo` (callback; react): The person undoes it.

### Reasoning

What the agent consulted to answer. _only the app shows it._

- Use: When knowing what was consulted changes trust.
- Not: For a wait with no steps. → use ThinkingIndicator
- Accessibility: Folds itself when done, unless you have already touched it.

Props:

- `steps` (list; required): The real steps, in order.
- `running` (boolean; default false): Still working.
- `seconds` (number): How long it took.

### SourceList

The sources of an answer, folded into one line. _only the app shows it._

- Use: When an answer rests on two sources or more.
- Not: For a single source and its date. → use SourceNote
- Not: When it matters which sentence comes from each source. → use CitedText
- Accessibility: The link says that it opens another site.

Props:

- `sources` (list; required): The sources. Only http or https addresses are linked.
- `defaultOpen` (boolean; default false): Starts open.

### StreamingText

An answer you can read while it arrives. _only the app shows it._

- Use: When the answer is long and it helps to start reading before it ends.
- Not: For a text that is already complete. → use Text
- Not: While no word has arrived. → use TextLoading
- Accessibility: Screen readers get the text when it ends, not word by word.
- Accessibility: It is always text: it never interprets markup.

Props:

- `text` (text; required): What has been received so far.
- `streaming` (boolean; default false): It is still arriving.

### TaskList

The agent’s tasks: the ones done and the ones left. _only the app shows it._

- Use: When new tasks show up as the agent moves on.
- Not: When the order matters and is known from the start. → use Plan
- Not: For the person to tick options. → use Checkbox
- Accessibility: The status of each task is written, not only drawn.

Props:

- `title` (string; required): The name of the list.
- `tasks` (list; required): The tasks. More can be added while it works.

### TextLoading

A short wait that says which stage it is at. _only the app shows it._

- Use: When the wait is short and its stages can be named.
- Not: When the person needs to review each step. → use Reasoning
- Not: When there are no stages to name. → use ThinkingIndicator
- Accessibility: Screen readers hear a single phrase, not every change of stage.
- Accessibility: The text is readable at all times: the wave only changes its tone.

Props:

- `label` (text; required): What is being waited for, for screen readers. It does not change.
- `texts` (texts; required): The real stages, in order.
- `current` (number): The stage in progress, from 0, following the app’s events. Without it, it moves on its own up to the last one.
- `interval` (number; default 1600): Milliseconds between stages when it moves on its own.
- `showElapsed` (boolean; default false): Shows the seconds so far.

### ThinkingIndicator

Says what the agent is doing while you wait. _only the app shows it._

- Use: From sending until something appears.
- Not: When there are steps to show. → use Reasoning
- Accessibility: Announced once per stage.

Props:

- `label` (string; required): The real stage, in a short phrase.

### ToolCalls

The calls the agent made, with their result and time. _only the app shows it._

- Use: When the person needs to know which system was called and what it answered.
- Not: To tell the reasoning in words. → use Reasoning
- Not: When the whole answer fails. → use ErrorState
- Accessibility: A failed call keeps the list open and says so in words.

Props:

- `calls` (list; required): The real calls, in order. If one fails, `result` says what happened.

### Dialog

A decision that stops everything else. _only the app shows it._

- Use: Before deleting something that will not come back.
- Not: For a change that can be undone. → use Toast
- Accessibility: Focus enters on the safe way out, stays inside and returns to its origin.

Props:

- `open` (boolean; required): It is open.
- `title` (string; required): The consequence.
- `children` (children; required): The explanation.
- `confirmLabel` (string; required): The verb of what it will do.
- `danger` (boolean; default false): Deletes something or cannot be undone.
- `onConfirm` (callback; required): The person confirmed.
- `onClose` (callback; required): The person left.

### EmptyState

Nothing here yet, and how to change that. _only the app shows it._

- Use: The first time, or when a search returns nothing.
- Not: When the value is zero: zero is data too. → use MetricCard
- Accessibility: It is text with an action, not a silent drawing.

Props:

- `title` (string; required): What is missing.
- `detail` (string): How it fills up.
- `actionLabel` (string): The first step.
- `onAction` (callback): Takes the first step.

### ErrorState

Something failed, and how to go on. _only the app shows it._

- Use: Exactly where the failed piece would have been.
- Not: When there is no data, but nothing failed. → use EmptyState
- Accessibility: Announced when it appears.

Props:

- `title` (string; required): What happened.
- `detail` (string): What is kept or what to do.
- `onRetry` (callback): Tries again.

### Skeleton

Holds the place of what is loading. _only the app shows it._

- Use: When the shape of the content is already known.
- Not: While the agent decides what to show. → use ThinkingIndicator
- Accessibility: It stays still and is announced once as “loading”.

Props:

- `shape` (enum; text | card | chart | table; default text): The shape of what is coming.

### Toast

Confirms something that already happened. _only the app shows it._

- Use: When the result is not visible where the person is looking.
- Not: If something must be decided. → use Dialog
- Accessibility: Does not leave on its own if it carries an action.

Props:

- `message` (string; required): What happened.
- `tone` (enum; success | warning | error; default success): The outcome.
- `actionLabel` (string): A way back, such as undo.
- `onAction` (callback): What the way back does.
- `onClose` (callback; required): Closes the notice.
