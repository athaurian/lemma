---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q98"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.2, Problem Set 1.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps12"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q98.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 76 / book p. 67)"
rubric_files: []
has_diagram: false
---

## Problem

Plot the function over the interval $[1.5, 2.5]$. Zoom in on the graph to determine how close $x$ must be to $2$ in order that $f(x)$ is within $0.002$ of $4$. Your answer should be of the form "If $x$ is within \_\_\_\_\_ of $2$, then $f(x)$ is within $0.002$ of $4$."
f(x) = x^2

## Hint

Solve $|f(x) - 4| < 0.002$ for $x$ near $2$, or read the largest $\delta$ off the zoomed graph.

## Solution

If $x$ is within $0.00049$ of $2$, then $f(x)$ is within $0.002$ of $4$. Indeed $|x^2 - 4| = |x - 2||x + 2|$ and $|x + 2| \le 4.0005$ for $|x - 2| \le 0.00049$, so $|x^2 - 4| \le 0.00049 \cdot 4.0005 < 0.002$. The largest admissible $\delta$ is $\sqrt{4.002} - 2 \approx 0.00049994$.
