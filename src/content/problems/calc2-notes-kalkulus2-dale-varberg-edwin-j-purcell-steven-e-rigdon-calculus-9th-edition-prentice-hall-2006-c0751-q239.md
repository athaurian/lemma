---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q239"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 15 Differential Equations - Chapter Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ch15-review-concepts-test"
question_number: 3
question_label: "Concepts Test 3"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "differential-equations"
difficulty: 2
question_format: "true-false"
choices:
  - key: "T"
    text: "True"
  - key: "F"
    text: "False"
correct_choice: "T"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 796)"
rubric_files: []
has_diagram: false
---

## Problem

$y = \tan x + \sec x$ is a solution of $2y' - y^2 = 1$.

## Hint

Compute $y'$ and $(\tan x + \sec x)^2$.

## Solution

True. Here $y' = \sec^2 x + \sec x\tan x$ and $y^2 = \tan^2 x + 2\sec x\tan x + \sec^2 x$. Thus
$$2y' - y^2 = 2\sec^2 x + 2\sec x\tan x - \tan^2 x - 2\sec x\tan x - \sec^2 x = \sec^2 x - \tan^2 x = 1.$$
