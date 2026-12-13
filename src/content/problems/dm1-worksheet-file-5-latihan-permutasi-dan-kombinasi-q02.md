---
id: "dm1-worksheet-file-5-latihan-permutasi-dan-kombinasi-q02"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Latihan Permutasi dan Kombinasi (Worksheet Discrete Mathematics 1)"
paper_slug: "dm1-worksheet-file-5-latihan-permutasi-dan-kombinasi"
question_number: 2
question_label: "2"
points: null
language: "id"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-worksheet-file-5-latihan-permutasi-dan-kombinasi-q02.py"
source_files:
  - "md_01/worksheets/5_latihan_permutasi_dan_kombinasi.pdf (p. 5)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "The grid figure was reconstructed from the embedded raster: 11 columns and 5 rows, every street segment present, A at the bottom-left corner and B at the top-right corner. The lattice structure was checked programmatically against the source image."
  - "The worksheet states the solution outline (16 steps, 11 RIGHT and 5 UP) but leaves the final count as an ellipsis. The count is completed and verified here."
  - "No rubric or answer key exists for this worksheet. The worksheet prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Berapa banyaknya lintasan terpendek dari A ke B pada gambar berikut:

![An 11 by 5 grid of streets with A at the bottom-left corner and B at the top-right corner](/diagrams/dm1-worksheet-file-5-latihan-permutasi-dan-kombinasi-q02-fig1.svg)

## Hint

Every shortest path is a sequence of 11 RIGHT steps and 5 UP steps. Count the sequences with two kinds of identical steps.

## Solution

The grid has 11 columns and 5 rows, with $A$ at the bottom-left corner and $B$ at the top-right corner. A shortest path never moves left or down, so it consists of exactly 11 RIGHT steps and 5 UP steps, 16 steps in total. The worksheet states this decomposition and hints at permutations with identical elements.

Two paths are the same exactly when the RIGHT and UP steps occupy the same positions, so the number of shortest paths equals the number of words of length 16 with 11 identical R and 5 identical U:

$$\binom{16}{5} = \frac{16!}{11!\,5!} = \frac{16 \cdot 15 \cdot 14 \cdot 13 \cdot 12}{5 \cdot 4 \cdot 3 \cdot 2 \cdot 1} = \boxed{4368}.$$

Equivalently, choose which 5 of the 16 steps are UP. The count is confirmed by a lattice-path dynamic program in the verification script.
