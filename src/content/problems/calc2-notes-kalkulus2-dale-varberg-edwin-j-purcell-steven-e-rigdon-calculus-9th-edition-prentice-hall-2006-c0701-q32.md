---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q32"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 32
question_label: "13.4 Exercise 32"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q32.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 704)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The depth (in feet) of water distributed by a rotating lawn sprinkler in an hour is $ke^{-r/10}$, $0\le r\le 10$, where $r$ is the distance from the sprinkler and $k$ is a constant. Determine $k$ if $100$ cubic feet of water is distributed in $1$ hour.

## Hint

Set the volume $\int_0^{2\pi}\int_0^{10} ke^{-r/10}r\,dr\,d\theta$ equal to $100$ and use $\int r e^{-r/10}dr = -(10r+100)e^{-r/10}$.

## Solution

The total volume in one hour is $$\int_0^{2\pi}\int_0^{10} ke^{-r/10}r\,dr\,d\theta = 2\pi k\left[-(10r+100)e^{-r/10}\right]_0^{10} = 2\pi k\left(100-\frac{200}{e}\right).$$ Setting this equal to $100$, $$k = \frac{100}{2\pi\left(100-\frac{200}{e}\right)} = \boxed{\frac{e}{2\pi(e-2)}} \approx 0.602$$
