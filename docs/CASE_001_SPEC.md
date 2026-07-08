# Case 001 Specification

## Status

Prototype approved for build.

Clinical release status: HOLD  
Final lock status: not locked

Do not generate Case 002.

## Case identity

Case ID: `case-001`  
Station number: Station 001  
Learner title: Chest discomfort after lunch  
Internal title: Chest discomfort after lunch in a 58-year-old man  
Station type: Patient consultation  
Phase: Emergency stations  
Pattern: Chest pain  
Setting: General practice clinic

## Visible Station Card

This is the only content shown before the live attempt starts.

```text
Station 001

Chest discomfort after lunch in a 58-year-old man

CANDIDATE INFORMATION AND TASKS

You are working in a general practice clinic.

Your next patient is David Nguyen, aged 58 years.
He has come in because of chest discomfort that started after lunch.

YOUR TASKS ARE TO:

• Take a concise, relevant and focused history.
• Ask the examiner for any examination findings or observations you require.
• Explain your likely concerns to the patient.
• Discuss your management plan.
```

## Patient opening

```text
Doctor, I think it is just indigestion, but my chest feels really tight.
```

## Interaction model

The learner speaks aloud.

The website does not listen.
The website does not judge speech.
The website does not require typing.

The learner asks aloud first.
Then they open the panel that matches what they asked.

## Reveal panels

Use these panels:

1. Pain story
2. Associated symptoms
3. Risk factors
4. Past history and medicines
5. Other danger checks
6. Observations and examination
7. Ideas and concerns
8. Response to your plan

## Special panel rule

“Response to your plan” must not be visible during early history.

It unlocks only after the learner clicks:

```text
I have discussed my plan.
```

## Finish station

Button label:

```text
Finish station
```

When clicked:
- lock the station
- unlock Review
- update Journey
- navigate to Review

## Review sections

Use these sections:

1. Self-check
2. Result mirror
3. What changed
4. Safe version
5. Thinking traps
6. What-if paths
7. Try again

## Result mirror labels

Use:

- Likely safe
- Borderline
- Likely unsafe

Do not call it a final mark.

## Key safety direction

The safe path is:

- Treat the presentation as possible serious chest pain.
- Arrange ambulance transfer.
- Tell David not to drive.
- Avoid reassuring as indigestion.
- Avoid waiting for clinic blood tests.
- Explain the concern simply.

## Do not expose early

Before Finish station, do not show:

- safe version
- result mirror
- thinking traps
- what-if paths
- critical errors
- diagnosis
- teaching notes

## Current approved clinical wording

Safe version:

```text
David, I understand why you thought this might be indigestion.

But your symptoms could also be coming from your heart.
The tight central chest pain, sweating, nausea, breathlessness, and pain going to your arm and jaw make this unsafe to manage here.

I am arranging an ambulance now.
Please do not drive yourself.

While we wait, I want you to rest.
I will keep checking you and prepare a handover for the ambulance team.
```

Rescue version:

```text
David, I first considered indigestion because it started after lunch.

But after hearing more, I am more concerned.
This pattern could be heart-related.

We should not wait here to prove it.
I am arranging an ambulance now, and I do not want you to drive yourself.
```
