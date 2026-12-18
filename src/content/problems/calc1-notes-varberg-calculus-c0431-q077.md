---
id: "calc1-notes-varberg-calculus-c0431-q077"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 77
question_label: "Problem Set 8.2 #35"
points: null
language: "en"
topics:
  - "limits-and-continuity"
difficulty: 1
question_format: "open"
correct_choice: null
verification: "self-derived"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 439)"
rubric_files: []
references: []
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\lim_{x \to \infty} e^{\cos x}$$

## Hint

What values does $\cos x$ take as $x\to\infty$?

## Solution

As $x\to\infty$, $\cos x$ oscillates between $-1$ and $1$, taking every value in that interval infinitely often. Hence $e^{\cos x}$ oscillates between $e^{-1}$ and $e$, and the limit does not exist.
