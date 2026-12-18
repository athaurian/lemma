---
id: "calc1-notes-varberg-calculus-c0399-q171"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.7"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-7"
question_number: 26
question_label: "26"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q171.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 419)"
rubric_files: []
has_diagram: false
---

## Problem

Mary bailed out of her plane at an altitude of 8000 feet, fell freely for 15 seconds, and then opened her parachute. Assume that the drag coefficients are $a = 0.10$ for free fall and $a = 1.6$ with the parachute. When did she land?

## Hint

Use Problem 24 in two stages: free fall for 15 s with $a=0.10$, then $a=1.6$ from that velocity and altitude.

## Solution

Free fall ($a=0.1$, $v_0=0$, $y_0=8000$): $v_\infty = -320$, $v(15) = 320e^{-1.5}-320\approx -248.6$ ft/s and $y(15) = 8000-4800+3200(1-e^{-1.5})\approx 5686$ ft. With the parachute ($a=1.6$, $v_\infty = -20$): $y(t) = 5686-20(t-15)+\frac{-248.6+20}{1.6}\left(1-e^{-1.6(t-15)}\right)$. Setting $y=0$ gives $t\approx \boxed{292}$ s after bailing out, so she landed about 292 seconds (4.9 minutes) after jumping.
