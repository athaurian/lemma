---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q256"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 15 Differential Equations - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ch15-review-sample-test"
question_number: 10
question_label: "Sample Test Problem 10"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "differential-equations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q256.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 796)"
rubric_files: []
has_diagram: false
---

## Problem

$y'' + y = \sec x\tan x$

## Hint

Variation of parameters with $u_1 = \cos x$, $u_2 = \sin x$, $W = 1$.

## Solution

With $u_1 = \cos x$, $u_2 = \sin x$, $W = 1$,
$$v_1 = -\int \sin x\sec x\tan x\,dx = -\int\tan^2x\,dx = x - \tan x,$$
$$v_2 = \int \cos x\sec x\tan x\,dx = \int\tan x\,dx = -\ln|\cos x|.$$
So $y_p = (x - \tan x)\cos x - \sin x\ln|\cos x| = x\cos x - \sin x - \sin x\ln|\cos x|$. Dropping $-\sin x$,
$$y = C_1\cos x + C_2\sin x + x\cos x - \sin x\ln|\cos x|.$$
