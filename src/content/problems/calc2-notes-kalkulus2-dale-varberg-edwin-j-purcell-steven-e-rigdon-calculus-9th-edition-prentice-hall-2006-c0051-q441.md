---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q441"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 0.8, Chapter Review (Sample Test Problems)"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ch08-st"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "prerequisites"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q441.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 61 / book p. 52)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose $|x| \le 2$. Use properties of absolute values to show that
$$\left|\frac{2x^2 + 3x + 2}{x^2 + 2}\right| \le 8.$$

## Hint

Bound the numerator with $|2x^2 + 3x + 2| \le 2|x|^2 + 3|x| + 2 \le 16$ and the denominator below by $x^2 + 2 \ge 2$.

## Solution

For $|x| \le 2$,
$$|2x^2 + 3x + 2| \le 2|x|^2 + 3|x| + 2 \le 8 + 6 + 2 = 16,$$
while $x^2 + 2 \ge 2$. Dividing,
$$\left|\frac{2x^2 + 3x + 2}{x^2 + 2}\right| \le \frac{16}{2} = 8.$$
