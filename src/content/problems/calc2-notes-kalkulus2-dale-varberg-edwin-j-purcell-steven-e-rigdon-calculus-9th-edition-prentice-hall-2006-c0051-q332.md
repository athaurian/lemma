---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q332"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.6, Problem Set 1.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps16"
question_number: 63
question_label: "63"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 99 / book p. 90)"
rubric_files: []
has_diagram: false
---

## Problem

Starting at 4 A.M., a hiker slowly climbed to the top of a mountain, arriving at noon. The next day, he returned along the same path, starting at 5 A.M. and getting to the bottom at 11 A.M. Show that at some point along the path his watch showed the same time on both days.

## Hint

Compare the hiker's positions on the two days as functions of the time of day.

## Solution

Let $p_1(t)$ and $p_2(t)$ be his positions along the path at time $t$ of day 1 and day 2 respectively, measured from the bottom, for $t \in [5, 11]$ A.M., both continuous. On day 1 he is climbing, on day 2 descending. At $t = 5$: $p_1(5) > 0 = p_2(5)$ (he started at 4 A.M. on day 1, so by 5 A.M. he is above the bottom, while on day 2 he starts at the bottom at 5 A.M.). At $t = 11$: $p_1(11) < p_1(12) = \text{top} = p_2(5)$... hmm; on day 2 at 11 A.M. he reaches the bottom, $p_2(11) = 0 < p_1(11)$. So $h(t) = p_1(t) - p_2(t)$ satisfies $h(5) > 0 > h(11)$, and the Intermediate Value Theorem gives $c$ with $h(c) = 0$: at that time both days he is at the same place, so his watch showed the same time on both days.
