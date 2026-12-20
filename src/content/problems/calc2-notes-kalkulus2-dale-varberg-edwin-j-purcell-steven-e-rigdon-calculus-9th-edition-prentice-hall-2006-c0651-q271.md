---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q271"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Review and Preview Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-review-preview"
question_number: 271
question_label: "Review & Preview 33"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q271.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 683)"
rubric_files: []
has_diagram: false
---

## Problem

The solid in three-space bounded above by $z=9-x^{2}-y^{2}$ and below by the $xy$-plane. Hint: Interpret this as a solid of revolution.

## Hint

Revolve the region under $z=9-x^{2}$, $0\le x\le 3$, about the $z$-axis, or sum disks of radius $\sqrt{9-z}$.

## Solution

The solid is obtained by revolving the region under $z=9-x^{2}$ (for $0\le x\le 3$) about the $z$-axis. At height $z$ the cross-section is a disk of radius $r=\sqrt{9-z}$, so
$$V=\pi\int_{0}^{9}(9-z)\,dz=\pi\left[9z-\frac{z^{2}}{2}\right]_{0}^{9}=\frac{81\pi}{2}.$$
