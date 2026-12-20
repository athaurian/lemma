---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q221"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Chapter 13 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 15
question_label: "13.10 Concepts Test 15"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "true-false"
choices:
  - key: "T"
    text: "True"
  - key: "F"
    text: "False"
correct_choice: "T"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q221.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 737)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

If $|f_x| \le 2$ and $|f_y| \le 2$, then the surface $G$ determined by $z = f(x,y)$, $0 \le x \le 1$, $0 \le y \le 1$, has area at most $3$.

## Hint

Surface area is $\iint_G \sqrt{1+f_x^2+f_y^2}\,dA$.

## Solution

The surface area is
$$\iint_G \sqrt{1+f_x^2+f_y^2}\,dA.$$
Since $|f_x|\le 2$ and $|f_y|\le 2$, the integrand is at most $\sqrt{1+4+4} = 3$, so
$$\text{Area} \le \iint_G 3\,dA = 3\cdot 1 = 3.$$
The assertion is **true**.
