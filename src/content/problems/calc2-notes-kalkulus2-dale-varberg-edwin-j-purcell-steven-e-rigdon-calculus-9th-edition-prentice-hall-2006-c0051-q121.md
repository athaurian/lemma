---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q121"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.2, Problem Set 1.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps12"
question_number: 31
question_label: "31"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 76 / book p. 67)"
rubric_files: []
has_diagram: false
---

## Problem

Which of the following are equivalent to the definition of limit?
(a) For some $\varepsilon > 0$ and every $\delta > 0$, $0 < |x - c| < \delta \Rightarrow |f(x) - L| < \varepsilon$.
(b) For every $\delta > 0$, there is a corresponding $\varepsilon > 0$ such that $0 < |x - c| < \varepsilon \Rightarrow |f(x) - L| < \delta$
(c) For every positive integer $N$, there is a corresponding positive integer $M$ such that $0 < |x - c| < 1/M \Rightarrow |f(x) - L| < 1/N$.
(d) For every $\varepsilon > 0$, there is a corresponding $\delta > 0$ such that $0 < |x - c| < \delta$ and $|f(x) - L| < \varepsilon$ for some $x$.

## Hint

Compare the quantifier structure with "for every $\varepsilon > 0$ there is $\delta > 0$ such that for all $x$, $0 < |x - c| < \delta \Rightarrow |f(x) - L| < \varepsilon$".

## Solution

(b) is equivalent: renaming $\delta$ as $\varepsilon'$ and $\varepsilon$ as $\delta'$ gives exactly the definition.

(c) is equivalent: given $\varepsilon > 0$ pick $N$ with $1/N \le \varepsilon$ and then $M$ with $1/M \le \delta$ for the $\delta$ that the definition gives for $1/N$.

(a) is not equivalent, since it only requires one fixed $\varepsilon$ and weakens the statement to $|f(x) - L| < \varepsilon$ near $c$.

(d) is not equivalent, since "for some $x$" only requires one point in the punctured interval to satisfy the inequality, which is far weaker than requiring it for all $x$.

So (b) and (c) are equivalent to the definition.
