---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q102"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.6, Problem Set 5.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps56"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q102.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 322)"
rubric_files: []
has_diagram: false
---

## Problem

A straight wire 7 units long has density $\delta(x) = \sqrt{x}$ at a point $x$ units from one end. Find the distance from this end to the center of mass.

## Hint

The center of mass of a rod is $\bar{x} = \frac{\int_0^7 x\delta(x)\,dx}{\int_0^7 \delta(x)\,dx}$.

## Solution

With $x$ measured from the given end, the mass is

$$m = \int_0^7 x^{1/2}\,dx = \frac{2}{3}x^{3/2}\Big|_0^7 = \frac{2}{3} \cdot 7^{3/2},$$

and the moment about that end is

$$M = \int_0^7 x \cdot x^{1/2}\,dx = \int_0^7 x^{3/2}\,dx = \frac{2}{5}x^{5/2}\Big|_0^7 = \frac{2}{5} \cdot 7^{5/2}.$$

Therefore

$$\bar{x} = \frac{M}{m} = \frac{\frac{2}{5}7^{5/2}}{\frac{2}{3}7^{3/2}} = \frac{3}{5} \cdot 7 = \frac{21}{5} = 4.2.$$

The center of mass is 4.2 units from the given end.

$$\boxed{\bar{x} = \frac{21}{5}}$$
