---
id: "calc1-notes-varberg-calculus-c0399-q164"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.7"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-7"
question_number: 19
question_label: "19"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q164.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 419)"
rubric_files: []
has_diagram: false
references:
  - kind: figure
    label: Figure 3
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 419

---

## Problem

Find the current $I$ as a function of time for the circuit of Figure 3 if the switch $S$ is closed and $I=0$ at $t=0$. (Figure 3: $R=10^6\ \Omega$, $L=1\ \mathrm{H}$, $E=1\ \mathrm{V}$.)

## Hint

$L\frac{dI}{dt}+RI = E$ with $L=1$, $R=10^6$, $E=1$.

## Solution

$I^{\prime}+10^6I = 1$, so $I = \boxed{10^{-6}\left(1-e^{-10^6t}\right)}$ (using $I(0)=0$).
