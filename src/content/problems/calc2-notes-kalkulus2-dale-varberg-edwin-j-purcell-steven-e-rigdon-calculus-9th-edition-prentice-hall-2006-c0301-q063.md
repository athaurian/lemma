---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q063"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.5, Problem Set 5.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps55"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q063.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 315)"
rubric_files: []
has_diagram: false
---

## Problem

A force of 6 pounds is required to keep a spring stretched $\frac{1}{2}$ foot beyond its normal length. Find the value of the spring constant and the work done in stretching the spring $\frac{1}{2}$ foot beyond its natural length.

## Hint

Hooke's Law gives the force as $F = ks$. Use the given force to find $k$, then integrate the force over the stretch.

## Solution

By Hooke's Law, $F = ks$. With $F = 6$ pounds when $s = \frac{1}{2}$ foot,

$$k = \frac{6}{1/2} = 12\ \text{lb/ft}.$$

The work in stretching the spring $\frac{1}{2}$ foot beyond its natural length is

$$W = \int_0^{1/2} 12s\,ds = 6s^2\Big|_0^{1/2} = 6\cdot\frac{1}{4} = \frac{3}{2}\ \text{ft-lb}.$$

\boxed{k = 12\ \text{lb/ft}, \quad W = \frac{3}{2}\ \text{ft-lb} = 1.5\ \text{ft-lb}}
