# Project Rules

## Project identity

Clinical Pathway is a clinical station practice prototype.

The learner practises one station first.
Then they review what happened.
Then they can retry.

The site must feel like clinical training, not a textbook and not a game.

## Main rooms

Use these rooms:

1. Home
2. Library
3. Station
4. Review
5. Journey

## Room jobs

### Home

Home gets the learner moving again.

It should show:
- site name
- short subtitle
- Continue journey
- Open library
- Retry last station
- Review last attempt

Home should not show:
- long teaching
- case answers
- detailed tracking
- hidden admin status

### Library

Library helps the learner choose a station.

For the prototype, show only:

Station 001  
Chest discomfort after lunch  
Phase: Emergency stations  
Pattern: Chest pain

Library must not show:
- diagnosis
- answer
- safe version
- review notes

### Station

Station is the live attempt.

It shows:
- Candidate Information and Tasks
- timer
- patient opening
- broad reveal panels
- Finish station

It does not teach before the attempt ends.

### Review

Review opens after Finish station.

It shows:
- Self-check
- Result mirror
- What changed
- Safe version
- Thinking traps
- What-if paths
- Try again

Review language must be strict but not shaming.

Use:
- This was safe.
- This was risky.
- This was too late.
- Try this part again.

Avoid:
- Wrong.
- Poor.
- Incompetent.
- You failed.

### Journey

Journey shows training state.

It should answer:
- Where am I?
- What did I last do?
- What should I revisit?
- What is my next useful move?

Use professional labels:
- Not started
- In progress
- Station finished
- Review opened
- Retry planned
- Reviewed

No badges.
No XP.
No streaks.
No rewards.

## Language standard

Write for a tired clinical brain.

Use:
- short sentences
- common words
- one idea at a time
- clear action words
- medical terms only when useful

Avoid:
- project jargon
- long paragraphs
- complex grammar
- heavy academic wording

Use headings like:
- What you see
- What changed
- Why it matters
- What to do now
- Safe version
- Try again

Avoid headings like:
- Cognitive architecture
- Dominant trap
- Taxonomy
- Performance schema

## Station card structure

The visible station card must use this structure:

Condition number  
Short title  

CANDIDATE INFORMATION AND TASKS

Setting.  
Patient context.  
Given information.

YOUR TASKS ARE TO:
- task 1
- task 2
- task 3
- task 4 if needed

Visible station card must not include:
- answer
- diagnosis leak in diagnostic stations
- memory anchor
- teaching notes
- critical errors
- safe version

## Hidden answer rule

The live Station is answer-hidden.

The Review is answer-open.

Do not mix them.

Memory:

Visible card = task.  
Review = learning.  
Journey = map.
