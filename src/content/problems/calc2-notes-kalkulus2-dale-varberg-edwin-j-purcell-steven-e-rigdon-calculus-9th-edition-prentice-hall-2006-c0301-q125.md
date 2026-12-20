---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q125"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.6, Problem Set 5.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps56"
question_number: 26
question_label: "26"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q125.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 323)"
rubric_files: []
has_diagram: false
---

## Problem

Use Pappus's Theorem to find the volume of the torus obtained when the region inside the circle $x^2 + y^2 = a^2$ is revolved about the line $x = 2a$.

## Hint

The centroid of the disk is its center $(0,0)$, and the distance from it to the line $x = 2a$ is $2a$.

## Solution

The region is the disk of radius $a$ centered at the origin. Its area is $A = \pi a^2$ and its centroid is at $(0, 0)$.

The axis of revolution is the vertical line $x = 2a$, so the centroid travels a circle of radius $d = 2a$ and the centroid covers distance $2\pi d = 4\pi a$.

By Pappus's Theorem,

$$V = 2\pi d A = 2\pi(2a)(\pi a^2) = 4\pi^2 a^3.$$

This matches the standard torus formula $V = 2\pi^2 R r^2$ with major radius $R = 2a$ and minor radius $r = a$.

$$\boxed{V = 4\pi^2 a^3}$$
