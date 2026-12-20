---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q065"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.5, Problem Set 5.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps55"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q065.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 315)"
rubric_files: []
has_diagram: false
---

## Problem

A force of 0.6 newton is required to keep a spring with a natural length of 0.08 meter compressed to a length of 0.07 meter. Find the work done in compressing the spring from its natural length to a length of 0.06 meter. (Hooke's Law applies to compressing as well as stretching.)

## Hint

The first datum gives the spring constant because the compression is the change in length. Then integrate the force from 0 to the second compression.

## Solution

Compressing the spring from 0.08 m to 0.07 m is a compression of $s = 0.01$ m, so

$$k = \frac{0.6}{0.01} = 60\ \text{N/m}.$$

Compressing from the natural length to 0.06 m is a compression of 0.02 m. Therefore

$$W = \int_0^{0.02} 60s\,ds = 30s^2\Big|_0^{0.02} = 30(0.0004) = 0.012\ \text{J}.$$

\boxed{W = 0.012\ \text{J}}
