---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q209"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.8, Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ch05-st"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q209.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 332)"
rubric_files: []
has_diagram: false
---

## Problem

An object weighing 200 pounds is suspended from the top of a building by a uniform cable. If the cable is 100 feet long and weighs 120 pounds, how much work is done in pulling the object and the cable to the top?

## Hint

The object needs a constant force over the full 100 feet. For the cable, integrate the weight of a slice times its lift distance.

## Solution

The object is lifted 100 ft with a constant force of 200 lb:

$$W_{\text{object}} = 200 \cdot 100 = 20{,}000 \text{ ft-lb}.$$

The cable weighs $120/100 = 1.2$ lb/ft. A piece of length $dx$ at depth $x$ weighs $1.2\, dx$ and is lifted $x$ ft:

$$W_{\text{cable}} = \int_0^{100} 1.2x\, dx = 0.6\left[x^2\right]_0^{100} = 6000 \text{ ft-lb}.$$

Adding the two parts,

$$W = 20{,}000 + 6000 = 26{,}000 \text{ ft-lb}.$$

$$\boxed{W = 26{,}000 \text{ ft-lb}}$$
