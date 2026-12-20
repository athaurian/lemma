---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q079"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.5, Problem Set 5.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps55"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q079.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 316)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The book prints a calculator/computer badge next to the number."
---

## Problem

Find the work done by the piston in Problem 16 if the area of the face of the piston is 2 square inches.

## Hint

The work is $\int p\,dv$, which depends on the gas and the volume change, not on the piston area. Only the force and the distance trade off.

## Solution

With area $A = 2$ in² the volume still runs from 16 to 2 cubic inches, and the force is $2p$. If the piston moves from $x_1 = 8$ to $x_2 = 1$,
$$W = \int_{x_2}^{x_1} 2p\,dx = \int_2^{16} p\,dv,$$
the same integral as in the previous problem, because $dv = 2\,dx$. Hence
$$W = 1600\left(2^{6/5}-1\right) \approx 2076\ \text{in-lb} \approx 173\ \text{ft-lb}.$$

\boxed{1600\left(2^{6/5}-1\right)\ \text{in-lb} \approx 2076\ \text{in-lb} \approx 173\ \text{ft-lb}}
