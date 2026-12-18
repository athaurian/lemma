---
id: "calc1-notes-varberg-calculus-c0431-q109"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 109
question_label: "Problem Set 8.3 #18"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 3
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q109.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 448)"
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

$$\int_{-\infty}^{\infty} \frac{dx}{(x^2+16)^2}$$

## Hint

Use the standard formula $\int_{-\infty}^{\infty}\frac{dx}{(x^2+a^2)^2}=\frac{\pi}{2a^3}$ with $a=4$, or a trig substitution.

## Solution

With $x=4\tan\theta$, $dx=4\sec^2\theta\,d\theta$ and $x^2+16=16\sec^2\theta$. Then

$$\int_{-\infty}^{\infty}\frac{dx}{(x^2+16)^2}=\int_{-\pi/2}^{\pi/2}\frac{4\sec^2\theta}{256\sec^4\theta}d\theta=\frac{1}{64}\int_{-\pi/2}^{\pi/2}\cos^2\theta\,d\theta=\frac{1}{64}\cdot\frac{\pi}{2}=\boxed{\frac{\pi}{128}}.$$

The integral converges to $\dfrac{\pi}{128}$.
