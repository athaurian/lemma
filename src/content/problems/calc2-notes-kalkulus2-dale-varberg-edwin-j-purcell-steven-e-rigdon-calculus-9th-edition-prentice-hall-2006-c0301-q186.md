---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q186"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.8, Chapter Review (Concepts Test)"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ch05-ct"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice: "false"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q186.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 331)"
rubric_files: []
has_diagram: false
---

## Problem

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

The work required to stretch a spring 2 inches beyond its natural length is twice that required to stretch it 1 inch (assume Hooke's Law).

## Hint

Hooke's Law gives force $ks$, and work is the integral of force over the stretch.

## Solution

By Hooke's Law the force at stretch $s$ is $ks$, so

$$W(x) = \int_0^x ks\, ds = \frac{kx^2}{2}.$$

Then $W(1) = k/2$ and $W(2) = 2k$, so

$$\frac{W(2)}{W(1)} = \frac{2k}{k/2} = 4.$$

Stretching 2 inches takes four times the work of stretching 1 inch, not twice.

$$\boxed{\text{False}}$$
