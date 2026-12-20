---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q71"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.1, Problem Set 1.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps11"
question_number: 27
question_label: "27"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q71.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 68 / book p. 59)"
rubric_files: []
has_diagram: false
---

## Problem

$\lim_{x\to \pi/4}\dfrac{(x - \pi/4)^2}{(\tan x - 1)^2}$

## Hint

Use $\tan x - 1 = \dfrac{\sin(x - \pi/4)}{\cos x\cos(\pi/4)}$ and $\lim_{u\to 0}\frac{u}{\sin u} = 1$.

## Solution

Since $\tan x - \tan\frac{\pi}{4} = \dfrac{\sin(x - \frac{\pi}{4})}{\cos x\cos\frac{\pi}{4}}$, the quotient is $\left(\dfrac{u\cos x\cos\frac{\pi}{4}}{\sin u}\right)^2$ with $u = x - \frac{\pi}{4} \to 0$. Its limit is $\cos^4\frac{\pi}{4} = \left(\frac{\sqrt{2}}{2}\right)^4 = \dfrac{1}{4}$.
