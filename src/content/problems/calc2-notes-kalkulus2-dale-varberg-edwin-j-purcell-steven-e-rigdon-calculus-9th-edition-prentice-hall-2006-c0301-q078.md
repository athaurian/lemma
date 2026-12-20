---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q078"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.5, Problem Set 5.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps55"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q078.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 316)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The book prints a calculator/computer badge next to the number."
---

## Problem

A cylinder and piston, whose cross-sectional area is 1 square inch, contain 16 cubic inches of gas under a pressure of 40 pounds per square inch. If the pressure and the volume of the gas are related adiabatically (i.e., without loss of heat) by the law $pv^{1.4} = c$ (a constant), how much work is done by the piston in compressing the gas to 2 cubic inches?

## Hint

Find $c$ from the initial state and integrate $p = c/v^{7/5}$ from $v = 16$ down to $v = 2$.

## Solution

The law is $pv^{7/5} = c$, so $c = 40(16)^{7/5}$. The work in compressing from 16 to 2 cubic inches is

$$W = \int_2^{16} c\,v^{-7/5}dv = c\left[-\frac{5}{2}v^{-2/5}\right]_2^{16} = \frac{5c}{2}\left(2^{-2/5}-16^{-2/5}\right).$$

With $c = 40\cdot 16^{7/5}$,

$$\frac{5c}{2}\cdot 2^{-2/5} = 100\cdot 16^{7/5}\cdot 2^{-2/5} = 1600\cdot 2^{6/5},$$

and

$$\frac{5c}{2}\cdot 16^{-2/5} = 100\cdot 16 = 1600.$$

Therefore

$$W = 1600\left(2^{6/5}-1\right) \approx 2075.8\ \text{in-lb} \approx 173\ \text{ft-lb}.$$

\boxed{1600\left(2^{6/5}-1\right)\ \text{in-lb} \approx 2076\ \text{in-lb} \approx 173\ \text{ft-lb}}
