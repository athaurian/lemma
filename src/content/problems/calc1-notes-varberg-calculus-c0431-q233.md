---
id: "calc1-notes-varberg-calculus-c0431-q233"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 233
question_label: "Problem Set 8.5 Sample Test #16"
points: null
language: "en"
topics:
  - "limits-and-continuity"
  - "derivative-applications"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q233.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 454)"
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

$$\lim_{x\to\pi/2}\frac{\tan 3x}{\tan x}$$

## Hint

Set $u=x-\pi/2$ and use $\tan(\pi/2+u)=-\cot u$.

## Solution

Let $u=x-\dfrac{\pi}{2}$, so $u\to0$. Then $\tan x=-\cot u$ and $\tan 3x=\tan\left(\dfrac{3\pi}{2}+3u\right)=-\cot 3u$. Hence

$$\frac{\tan 3x}{\tan x}=\frac{\cot 3u}{\cot u}=\frac{\cos 3u\,\sin u}{\sin 3u\,\cos u}\longrightarrow\frac{1\cdot u}{3u\cdot1}=\boxed{\frac13}.$$
