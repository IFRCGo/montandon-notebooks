# Montandon Data Cookbook

:::{admonition} About This Cookbook
:class: important
Ten **ready-made analyses (notebooks)** for exploring disaster data in Montandon, from a first search to satellite images of a flood. Read the saved results on each page, run a recipe yourself, or open it in Google Colab to change the search.
:::

## What Is Montandon?

Montandon is an IFRC digital asset, developed within GO, and open as a shared data resource for the whole humanitarian community. It brings records of hazards, disasters and their impacts from many sources into one common format.

- **New to Montandon?** Read the introduction and get access on the [Montandon page in IFRC GO](https://go.ifrc.org/montandon-landing).
- **Need the technical detail?** See the [data sources and data model](https://ifrcgo.org/monty-stac-extension/model/sources/) in the technical documentation.

## Cookbook at a Glance

::::{grid} 1 1 2 2

:::{grid-item-card} Part I — Foundations
**[Recipe 1](notebooks/01_Getting_Started_Montandon_STAC_API.ipynb)** Connect to Montandon, run a first search and trace a shelter figure from the 2024 floods in Spain to its source.

**[Recipe 2](notebooks/08_Queryables_Deep_Dive.ipynb)** Find out which fields you can search, then filter flood, earthquake and displacement records in the Philippines.
:::

:::{grid-item-card} Part II — Data Analysis
**[Recipe 3](notebooks/02_Montandon_data_analysis.ipynb)** Compare how different sources describe Storm Boris and the September 2024 floods in Central Europe.

**[Recipe 4](notebooks/03_Time_Series_Analysis.ipynb)** Compare when flood and cyclone records begin in Bangladesh, and separate seasonal patterns from longer changes.

**[Recipe 5](notebooks/09_EMDAT_Impact_Analysis.ipynb)** Find deaths and people affected in EM-DAT, using floods in eight South Asian countries in 2020.
:::

:::{grid-item-card} Part III — Visualization
**[Recipe 6](notebooks/04_Recent_Cyclone_Tracking.ipynb)** Animate the track of Hurricane Beryl and find the 24 hours when it strengthened most.

**[Recipe 7](notebooks/05_Earthquakes_visualization.ipynb)** Map earthquakes and check which hazard and impact reports belong with a selected event.

**[Recipe 8](notebooks/06_Snow_Cold_Wave_Impact_Analysis.ipynb)** Explore the reported impacts of cold waves and snowstorms in Europe and Central Asia on a dashboard.
:::

:::{grid-item-card} Part IV — Advanced
**[Recipe 9](notebooks/07_cascading_impacts_analysis.ipynb)** Follow the February 2023 earthquakes in Türkiye and Syria from the shaking to the reported impacts.

**[Recipe 10](notebooks/10_CEMS_Flood_Satellite_Imagery.ipynb)** Compare satellite images from before and after the 2026 flood in Crete, with flood depth, land and buildings.
:::
::::

## Quick Start

You can read every recipe without an account. To run one, you need your own Montandon token.

1. Follow the steps in [Getting Started](getting-started.md) to get your token.
2. Open a recipe and choose how to run it. Neither way needs anything installed on your computer.
   - **On the recipe page (Recipes 1, 3, 6 and 9):** press the power button at the top, then **Run all cells**. You can run the code, but not change it.
   - **In Google Colab (every recipe):** select **Open in Colab** at the top of the page. You can change the code and save the files that a recipe creates.

To work on your own computer instead, see the [local setup](https://github.com/IFRCGo/montandon-notebooks#run-locally).

## Support

For help with access or data, use the contact on the [Montandon page in IFRC GO](https://go.ifrc.org/montandon-landing). To report a problem with a recipe, [open an issue on GitHub](https://github.com/IFRCGo/montandon-notebooks/issues).

## License

These examples are provided under the **MIT License**. Data accessed through the Montandon API is subject to each provider's own licence terms.
