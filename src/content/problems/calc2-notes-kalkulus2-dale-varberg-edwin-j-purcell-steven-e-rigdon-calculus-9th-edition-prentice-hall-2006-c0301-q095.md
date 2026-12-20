---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q095"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.5, Problem Set 5.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps55"
question_number: 33
question_label: "33"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q095.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 317)"
rubric_files: []
has_diagram: false
---

## Problem

Find the total force exerted by the water against the bottom of the swimming pool shown in Figure 19, assuming it is full of water.

## Hint

The bottom is a slanted rectangle. Find its area from the slant length and put the pressure at the centroid depth.

## Solution

From the figure, the pool is 20 feet long and 10 feet wide, with depth 4 feet at one end and 8 feet at the other, so the bottom drops 4 feet over a horizontal run of 20 feet. Its slant length is

$$\sqrt{20^2+4^2} = \sqrt{416} = 4\sqrt{26},$$

and its area is $A = 10\cdot 4\sqrt{26} = 40\sqrt{26}$ ft². The depth along the bottom varies linearly from 4 to 8 feet, so at the centroid it is $\bar{h} = 6$ feet. The pressure at the centroid is $62.4(6)$, and for a plane surface the total force is that pressure times the area:

$$F = 62.4(6)(40\sqrt{26}) = 14{,}976\sqrt{26} \approx 76{,}363\ \text{lb}.$$

As a check, with $x$ measured from the shallow end the depth is $4+\frac{x}{5}$ and $dA = 10\sqrt{1+\left(\frac{4}{20}\right)^2}\,dx$, so

$$F = 62.4\int_0^{20}\left(4+\frac{x}{5}\right)10\sqrt{1.04}\,dx = 62.4(10)\sqrt{1.04}(120) = 14{,}976\sqrt{26}.$$

\boxed{14{,}976\sqrt{26} \approx 76{,}363\ \text{lb}}
