---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q213"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.1 - Infinite Sequences"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 48
question_label: "9.1 Exercise 48"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 463)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

48. The completeness property of the real numbers says that for every set of real numbers that is bounded above, there exists a real number that is a least upper bound for the set. This property is usually taken as an axiom for the real numbers. Prove Theorem D using this property.

## Hint

Apply completeness to the set of terms of an increasing bounded sequence.

## Solution

Let $\{a_n\}$ be nondecreasing and bounded above. The set $A = \{a_n : n \ge 1\}$ is nonempty and bounded above, so by completeness it has a least upper bound $L$.

Let $\varepsilon > 0$. Since $L - \varepsilon$ is not an upper bound of $A$, there is $N$ with $a_N > L - \varepsilon$. For every $n \ge N$, monotonicity gives

$$L - \varepsilon < a_N \le a_n \le L,$$

so $|a_n - L| < \varepsilon$. Hence $a_n \to L$, which is Theorem D.
