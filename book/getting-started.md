# Getting Started

This cookbook has ten ready-made analyses (notebooks), called recipes. [Open Recipe 1](notebooks/01_Getting_Started_Montandon_STAC_API.ipynb) to explore the Montandon catalogue. You can read the saved results and expand **Source** to see the Python without signing in or installing anything.

To run Recipe 1 yourself, get your personal token first. You can run it on the recipe page, in Google Colab or in JupyterLab. To change a search, use Colab or JupyterLab.

## Get a Montandon token

You need an approved IFRC GO account and your own Montandon token. Follow the steps on the [Montandon page in IFRC GO](https://go.ifrc.org/montandon-landing). In your GO account, the token is under **Account Details → External Connections**. Store it privately.

See the [Montandon access guide](https://montandondata.org/get-started.html) for registration and account instructions.

All ten recipes use the [Montandon STAC API](https://montandon-eoapi.ifrc.org/stac). Each live search requires your own `MONTANDON_API_TOKEN`. Use the masked prompt if you prefer to enter it only for the current session.

## Run your first search

On a recipe page, **Open in Colab** opens that notebook. You can also select **Open in Google Colab** from the rocket menu beside **Downloads**. For a local copy, choose **Downloads** and select the `.ipynb` file.

::::{tab-set}
:::{tab-item} On the recipe page
You can run Recipes 1 to 9 on their own pages. Python runs in your browser, so there is nothing to install. Recipe 10 needs Colab or a local copy.

1. Open [Recipe 1](notebooks/01_Getting_Started_Montandon_STAC_API.ipynb) and press the power button at the top of the page.
2. Choose **Run all cells**. The first start can take about a minute.
3. Enter your token in the hidden box when it appears below the first code cell.

Good to know:

- Your token is not saved. You will be asked for it again after you close or reload the page.
- You cannot change the code or download the files that a recipe creates. Use Colab or a local copy for that.
- Maps use a Natural Earth background, so they look different from the saved ones. Reload the page to see the saved results again.
- If nothing appears, your network may block the libraries. Open the recipe in Colab instead.
:::

:::{tab-item} Google Colab
1. [Open Recipe 1 in Google Colab](https://colab.research.google.com/github/IFRCGo/montandon-notebooks/blob/main/book/notebooks/01_Getting_Started_Montandon_STAC_API.ipynb). The first code cell installs `pystac-client`.
2. Open **Secrets** using the key icon. Add `MONTANDON_API_TOKEN` as the name and your token as the value. Enable **Notebook access** for this recipe. For a single session, skip this step and use the masked prompt.
3. Choose **Runtime → Run all**. If prompted, enter your token in the hidden input.
:::

:::{tab-item} Local
Download Recipe 1. In a Python 3.12+ environment, open a terminal in the download folder and run

```bash
python -m pip install jupyterlab pystac-client==0.9.1 pandas
python -m jupyterlab
```

Open `01_Getting_Started_Montandon_STAC_API.ipynb` and choose **Run → Run All Cells**. Enter your token at the masked prompt. If you already set `MONTANDON_API_TOKEN` in your environment, the notebook reads it automatically.

To install the cookbook from GitHub, follow the [repository setup instructions](https://github.com/IFRCGo/montandon-notebooks#run-locally).
:::

::::

**Check your run.** In Step 2, look for **Connected to Montandon STAC API** and the date of your run. Step 3 lists the collections. Step 4 retrieves a sample of items. Change the date range in Step 5 and rerun the search to see which records change.

Keep tokens out of code cells, saved outputs, screenshots and Git.

## Choose a recipe

Start with the first two recipes to learn how to search. A *queryable* is a property the catalogue lets you filter on. Recipe 2 shows each property’s description and data type before you build a filter.

The numbers below follow the cookbook order. For example, Recipe 2 opens `08_Queryables_Deep_Dive.ipynb`. Use each notebook’s **Environment Setup** for its libraries and any additional data.

### Part I — Foundations

| Recipe | Run |
|---|---|
| [1. Connecting to the STAC API](notebooks/01_Getting_Started_Montandon_STAC_API.ipynb) | [Recipe 1 in Colab](https://colab.research.google.com/github/IFRCGo/montandon-notebooks/blob/main/book/notebooks/01_Getting_Started_Montandon_STAC_API.ipynb) |
| [2. Queryables & CQL2 Reference](notebooks/08_Queryables_Deep_Dive.ipynb) | [Recipe 2 in Colab](https://colab.research.google.com/github/IFRCGo/montandon-notebooks/blob/main/book/notebooks/08_Queryables_Deep_Dive.ipynb) |

### Part II — Data Analysis Recipes

| Recipe | Run |
|---|---|
| [3. Multi-Source Hazard Analysis](notebooks/02_Montandon_data_analysis.ipynb) | [Recipe 3 in Colab](https://colab.research.google.com/github/IFRCGo/montandon-notebooks/blob/main/book/notebooks/02_Montandon_data_analysis.ipynb) |
| [4. Time-Series Decomposition](notebooks/03_Time_Series_Analysis.ipynb) | [Recipe 4 in Colab](https://colab.research.google.com/github/IFRCGo/montandon-notebooks/blob/main/book/notebooks/03_Time_Series_Analysis.ipynb) |
| [5. EM-DAT People-Impact Analysis](notebooks/09_EMDAT_Impact_Analysis.ipynb) | [Recipe 5 in Colab](https://colab.research.google.com/github/IFRCGo/montandon-notebooks/blob/main/book/notebooks/09_EMDAT_Impact_Analysis.ipynb) |

### Part III — Visualization Recipes

| Recipe | Run |
|---|---|
| [6. Cyclone Track Animation](notebooks/04_Recent_Cyclone_Tracking.ipynb) | [Recipe 6 in Colab](https://colab.research.google.com/github/IFRCGo/montandon-notebooks/blob/main/book/notebooks/04_Recent_Cyclone_Tracking.ipynb) |
| [7. Earthquake Cluster Maps](notebooks/05_Earthquakes_visualization.ipynb) | [Recipe 7 in Colab](https://colab.research.google.com/github/IFRCGo/montandon-notebooks/blob/main/book/notebooks/05_Earthquakes_visualization.ipynb) |
| [8. Cold-Wave Impact Dashboard](notebooks/06_Snow_Cold_Wave_Impact_Analysis.ipynb) | [Recipe 8 in Colab](https://colab.research.google.com/github/IFRCGo/montandon-notebooks/blob/main/book/notebooks/06_Snow_Cold_Wave_Impact_Analysis.ipynb) |

### Part IV — Advanced Recipes

| Recipe | Run |
|---|---|
| [9. Cascading-Impact Analysis](notebooks/07_cascading_impacts_analysis.ipynb) | [Recipe 9 in Colab](https://colab.research.google.com/github/IFRCGo/montandon-notebooks/blob/main/book/notebooks/07_cascading_impacts_analysis.ipynb) |
| [10. Crete Flood from Satellite Imagery](notebooks/10_CEMS_Flood_Satellite_Imagery.ipynb) | [Recipe 10 in Colab](https://colab.research.google.com/github/IFRCGo/montandon-notebooks/blob/main/book/notebooks/10_CEMS_Flood_Satellite_Imagery.ipynb) |

## Explore the figures and maps

**Recipe 3 · Storm Boris.** Choose **Table** on either interactive map to read the values for the current filters. Optional shading shows country totals. It cannot tell you which areas flooded.

- **Map 1** counts provider IDs tagged to each country. Zero means the search found no matching IDs.
- **Map 2** shows one reported impact measure at a time. A dash means the selected report has no figure.

:::{dropdown} Do I need a Mapbox token or map files?
No. You can explore the saved maps without them. When you run Recipes 3, 6, 7, 8 or 9 yourself, the maps use a Natural Earth background, so they look different from the saved ones.

To use the IFRC basemap, add `MAPBOX_API_TOKEN` to Colab Secrets and grant the notebook access, or set it in your local environment before you start JupyterLab. The token needs access to the IFRC style. The notebooks do not ask for it.

Recipe 3 can also use the IFRC country boundaries. Follow the [IFRC mapping guide](https://go-wiki.ifrc.org/en/user_guide/making_maps_using_mapbox) to find `GO-admin-json/country/Europe`. Copy these six country GeoJSON files beside the notebook or upload them to **Files** in Colab.

- `AUT-country.json`, `CZE-country.json`, `HUN-country.json`
- `POL-country.json`, `ROU-country.json`, `SVK-country.json`

Without these files, the country outlines come from Natural Earth.

**About the boundaries.** Natural Earth boundaries and place names can differ from those used by IFRC. The maps do not imply any opinion of the IFRC or National Societies on the legal status of a territory or of its authorities.
:::

**Recipe 4 · Bangladesh.** Compare flood and cyclone starts on the same scale. In the saved example, four flood IDs start in June and seven cyclone IDs start in May. Check the monthly table below the chart to see the other months.

Expand **View figure data** where available to inspect the plotted values. When you run Recipes 3 to 9 in Colab or on your computer, look for the charts and data in a folder named after the recipe, such as `recipe3_outputs`.

## Troubleshooting

:::{dropdown} The API returned 401 Unauthorized
Check that you have a current Montandon token from IFRC GO. On the recipe page, run the setup cell again and enter the token. In Colab, check the secret name and notebook access. Locally, remove an expired environment variable or replace it before restarting Jupyter. Rerun the connection cell without printing the token.
:::

:::{dropdown} Python cannot find a library
Install the packages listed under **Environment Setup** for that recipe. In JupyterLab, check that the notebook kernel uses the same Python environment where you installed the packages. Restart the kernel and run the cells in order.
:::

:::{dropdown} A map is blank or does not use the IFRC basemap
The interactive maps need an internet connection. If one stays blank, check your connection and run the cell again. For Recipe 3, you can also read the country coverage table and **Map 2 data** in the saved notebook.

If the background is Natural Earth, check that the notebook can read `MAPBOX_API_TOKEN` and that the token has access to the IFRC style. If an outline in Recipe 3 comes from Natural Earth, check the filenames above.
:::
