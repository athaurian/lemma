---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q252"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.5, Problem Set 1.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps15"
question_number: 54
question_label: "54"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 91 / book p. 82)"
rubric_files: []
has_diagram: false
---

## Problem

We have given meaning to $\lim_{x\to A} f(x)$ for $A = a$, $a^-$, $a^+$, $-\infty$, $\infty$. Moreover, in each case, this limit may be $L$ (finite), $-\infty$, $\infty$, or may fail to exist in any sense. Make a table illustrating each of the 20 possible cases.

## Hint

Make five rows, one per approach $A$, and four columns for the outcomes $L$, $-\infty$, $\infty$, and "fails". In each cell give a short example such as $\lim_{x\to 0^+} 1/x = \infty$.

## Solution

One entry per approach (rows) and outcome (columns). Each cell gives an example.

| Approach | limit $L$ (finite) | limit $-\infty$ | limit $\infty$ | fails to exist |
| --- | --- | --- | --- | --- |
| $x\to a$ | $\lim_{x\to 2} x = 2$ | $\lim_{x\to 0} (-1/x^2) = -\infty$ | $\lim_{x\to 0} 1/x^2 = \infty$ | $\lim_{x\to 0}\sin(1/x)$ |
| $x\to a^-$ | $\lim_{x\to 2^-} x = 2$ | $\lim_{x\to 0^-} 1/x = -\infty$ | $\lim_{x\to 0^-} 1/x^2 = \infty$ | $\lim_{x\to 0^-}\sin(1/x)$ |
| $x\to a^+$ | $\lim_{x\to 2^+} x = 2$ | $\lim_{x\to 0^+} (-1/x) = -\infty$ | $\lim_{x\to 0^+} 1/x = \infty$ | $\lim_{x\to 0^+}\sin(1/x)$ |
| $x\to -\infty$ | $\lim_{x\to-\infty} 1/x = 0$ | $\lim_{x\to-\infty} x = -\infty$ | $\lim_{x\to-\infty} x^2 = \infty$ | $\lim_{x\to-\infty}\sin x$ |
| $x\to \infty$ | $\lim_{x\to\infty} 1/x = 0$ | $\lim_{x\to\infty} (-x) = -\infty$ | $\lim_{x\to\infty} x = \infty$ | $\lim_{x\to\infty}\sin x$ |

Each row displays one example of each of the four possible outcomes, giving the 20 cases.
