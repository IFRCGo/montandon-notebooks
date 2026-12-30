# Montandon Data Cookbook

Ten ready-made analyses (notebooks) for exploring disaster records through the IFRC Montandon SpatioTemporal Asset Catalog (STAC) API. The [online cookbook](https://ifrcgo.org/montandon-notebooks/) includes saved results you can read without a token. Expand **Source** to see how a search or figure was made.

[Getting Started](https://ifrcgo.org/montandon-notebooks/getting-started/) · [Open Recipe 1 in Colab](https://colab.research.google.com/github/IFRCGo/montandon-notebooks/blob/main/book/notebooks/01_Getting_Started_Montandon_STAC_API.ipynb) · [Browse the notebooks](book/notebooks/)

## Run the recipes

All ten recipes query the [Montandon STAC API](https://montandon-eoapi.ifrc.org/stac). For live searches, you need your own token from the [Montandon page in IFRC GO](https://go.ifrc.org/montandon-landing).

Use the masked prompt or provide `MONTANDON_API_TOKEN` through your local environment or Colab Secrets. Keep tokens out of code, outputs and version control.

### On the recipe page

Recipes 1 to 9 also run on their pages in the [online cookbook](https://ifrcgo.org/montandon-notebooks/). Press the power button, choose **Run all cells** and enter your token. Python runs in your browser. To change the code or keep the output files, use Colab or a local copy. Recipe 10 needs Colab or a local copy, because some of its libraries are not available in the browser.

### Google Colab

1. Choose a Colab link below. On a cookbook recipe page, use **Open in Colab** or the rocket menu beside **Downloads**.
2. To use a saved token, open **Secrets**, add `MONTANDON_API_TOKEN` and enable **Notebook access** for that recipe.
3. Follow **Environment Setup** and select **Runtime → Run all**.

### Run locally

Use Python 3.12+ and Git. Clone the repository and start JupyterLab with [uv](https://docs.astral.sh/uv/).

```bash
git clone https://github.com/IFRCGo/montandon-notebooks.git
cd montandon-notebooks
uv sync
uv run jupyter lab
```

If you use pip, activate a virtual environment in the cloned repository and run these commands instead of the two `uv` commands.

```bash
python -m pip install -r requirements.txt
python -m jupyterlab
```

Open `book/notebooks/01_Getting_Started_Montandon_STAC_API.ipynb` and choose **Run → Run All Cells**. Look for the connection message in Step 2 and a sample of records in Step 4. Each recipe also includes setup instructions for running the downloaded notebook on its own.

Recipe 10 needs a few more libraries. If you use uv, start the command with `uv pip install` instead of `python -m pip install`.

```bash
python -m pip install rasterio geopandas overturemaps "lonboard==0.17.0" "manywidgets[lonboard,numpy]==0.3.0"
```

### Map backgrounds (optional)

The maps in Recipes 3, 6, 7, 8 and 9 use a Natural Earth background unless you provide `MAPBOX_API_TOKEN` with access to the IFRC basemap. Set it in Colab Secrets or your local environment. The notebooks do not ask for it.

Recipe 3 can also use the IFRC country boundaries. Follow the [IFRC mapping guide](https://go-wiki.ifrc.org/en/user_guide/making_maps_using_mapbox) to find `GO-admin-json/country/Europe`. Place `AUT-country.json`, `CZE-country.json`, `HUN-country.json`, `POL-country.json`, `ROU-country.json` and `SVK-country.json` beside the notebook or upload them to **Files** in Colab. Without them, the outlines come from Natural Earth.

**About the boundaries.** Natural Earth boundaries and place names can differ from those used by IFRC. The maps do not imply any opinion of the IFRC or National Societies on the legal status of a territory or of its authorities.

The saved maps open without a Mapbox token. In Recipe 3, choose **Table** to read the country values for the active filters. The labels show country totals. They do not locate individual events or trace flood boundaries.

### Inspect the results

Recipe 2 exports its filtered records to CSV. Recipes 3 to 9 each write their data and figures to a folder named after the recipe, such as `recipe3_outputs/`. Download any files you want to keep before ending a Colab session.

## Notebooks

The [cookbook contents](book/myst.yml) define the recipe numbers. The numbers in the file names are older and do not match them. They are kept so that existing links still work.

| Recipe | File in `book/notebooks/` |
|---|---|
| 1 | `01_Getting_Started_Montandon_STAC_API.ipynb` |
| 2 | `08_Queryables_Deep_Dive.ipynb` |
| 3 | `02_Montandon_data_analysis.ipynb` |
| 4 | `03_Time_Series_Analysis.ipynb` |
| 5 | `09_EMDAT_Impact_Analysis.ipynb` |
| 6 | `04_Recent_Cyclone_Tracking.ipynb` |
| 7 | `05_Earthquakes_visualization.ipynb` |
| 8 | `06_Snow_Cold_Wave_Impact_Analysis.ipynb` |
| 9 | `07_cascading_impacts_analysis.ipynb` |
| 10 | `10_CEMS_Flood_Satellite_Imagery.ipynb` |

### Part I — Foundations

| Notebook | What to explore | Run |
|---|---|---|
| [1. Connecting to the STAC API](book/notebooks/01_Getting_Started_Montandon_STAC_API.ipynb) | Connect to the catalogue, search collections and trace a shelter figure to a GDACS record from the 2024 floods in Spain. | [Colab](https://colab.research.google.com/github/IFRCGo/montandon-notebooks/blob/main/book/notebooks/01_Getting_Started_Montandon_STAC_API.ipynb) |
| [2. Queryables & CQL2 Reference](book/notebooks/08_Queryables_Deep_Dive.ipynb) | Look up property descriptions and types, then compare flood, earthquake and displacement searches in the Philippines. | [Colab](https://colab.research.google.com/github/IFRCGo/montandon-notebooks/blob/main/book/notebooks/08_Queryables_Deep_Dive.ipynb) |

### Part II — Data Analysis Recipes

| Notebook | What to explore | Run |
|---|---|---|
| [3. Multi-Source Hazard Analysis](book/notebooks/02_Montandon_data_analysis.ipynb) | Compare provider IDs and explore Storm Boris records on IFRC maps. Switch to a table to see the same filtered values. | [Colab](https://colab.research.google.com/github/IFRCGo/montandon-notebooks/blob/main/book/notebooks/02_Montandon_data_analysis.ipynb) |
| [4. Time-Series Decomposition](book/notebooks/03_Time_Series_Analysis.ipynb) | Compare flood and cyclone starts in South Asia. Separate seasonal variation from trend and check the Bangladesh example. | [Colab](https://colab.research.google.com/github/IFRCGo/montandon-notebooks/blob/main/book/notebooks/03_Time_Series_Analysis.ipynb) |
| [5. EM-DAT People-Impact Analysis](book/notebooks/09_EMDAT_Impact_Analysis.ipynb) | Find deaths and people affected in EM-DAT, using floods in eight South Asian countries in 2020. | [Colab](https://colab.research.google.com/github/IFRCGo/montandon-notebooks/blob/main/book/notebooks/09_EMDAT_Impact_Analysis.ipynb) |

### Part III — Visualization Recipes

| Notebook | What to explore | Run |
|---|---|---|
| [6. Cyclone Track Animation](book/notebooks/04_Recent_Cyclone_Tracking.ipynb) | Animate the track of Hurricane Beryl and find the 24 hours when it strengthened most. | [Colab](https://colab.research.google.com/github/IFRCGo/montandon-notebooks/blob/main/book/notebooks/04_Recent_Cyclone_Tracking.ipynb) |
| [7. Earthquake Cluster Maps](book/notebooks/05_Earthquakes_visualization.ipynb) | Map earthquakes and check which hazard and impact reports belong with a selected event. | [Colab](https://colab.research.google.com/github/IFRCGo/montandon-notebooks/blob/main/book/notebooks/05_Earthquakes_visualization.ipynb) |
| [8. Cold-Wave Impact Dashboard](book/notebooks/06_Snow_Cold_Wave_Impact_Analysis.ipynb) | Explore the reported impacts of cold waves and snowstorms in Europe and Central Asia on a dashboard. | [Colab](https://colab.research.google.com/github/IFRCGo/montandon-notebooks/blob/main/book/notebooks/06_Snow_Cold_Wave_Impact_Analysis.ipynb) |

### Part IV — Advanced Recipes

| Notebook | What to explore | Run |
|---|---|---|
| [9. Cascading-Impact Analysis](book/notebooks/07_cascading_impacts_analysis.ipynb) | Follow the February 2023 earthquakes in Türkiye and Syria from the shaking to the reported impacts. | [Colab](https://colab.research.google.com/github/IFRCGo/montandon-notebooks/blob/main/book/notebooks/07_cascading_impacts_analysis.ipynb) |
| [10. Crete Flood from Satellite Imagery](book/notebooks/10_CEMS_Flood_Satellite_Imagery.ipynb) | Compare satellite images from before and after the 2026 flood in Crete, with flood depth, land and buildings. | [Colab](https://colab.research.google.com/github/IFRCGo/montandon-notebooks/blob/main/book/notebooks/10_CEMS_Flood_Satellite_Imagery.ipynb) |

## Data Sources

Montandon brings together records from many sources. See the [list of sources](https://ifrcgo.org/monty-stac-extension/model/sources/) in the technical documentation.
