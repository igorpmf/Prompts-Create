#!/usr/bin/env python3
"""
Generates 184 unique 586x434 (4:3) photographic example images in public/examples/<id>.jpg
using all 54 bespoke generated photographic base plates in src/assets/images/,
paired with tailored crops, optical effects, film emulsions, and lighting recipes.
"""

import concurrent.futures
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
IMG_SRC = ROOT / "src" / "assets" / "images"
OUT_DIR = ROOT / "public" / "examples"

BASES = {
    "low": str(IMG_SRC / "lowangle_city_1795791109902.jpg"),
    "high": str(IMG_SRC / "highangle_umbrella_1795791109216.jpg"),
    "eye": str(IMG_SRC / "eyelevel_barista_1795791110478.jpg"),
    "neon": str(IMG_SRC / "cinematic_neon_street_1795791111047.jpg"),
    "prod": str(IMG_SRC / "product_luxury_studio_1795791111626.jpg"),
    "port": str(IMG_SRC / "dramatic_portrait_studio_1795791111675.jpg"),
    "dutch": str(IMG_SRC / "dutchangle_subway_1795791910939.jpg"),
    "ots": str(IMG_SRC / "ots_diner_1795791911015.jpg"),
    "pov": str(IMG_SRC / "pov_motorcycle_1795791911350.jpg"),
    "worms": str(IMG_SRC / "wormsview_redwoods_1795791967203.jpg"),
    "birds": str(IMG_SRC / "birdsview_crosswalk_1795791966628.jpg"),
    "drone": str(IMG_SRC / "droneview_coast_1795791966766.jpg"),
    "iso": str(IMG_SRC / "isometric_courtyard_1795791910393.jpg"),
    "ground": str(IMG_SRC / "groundlevel_puddle_1795791911681.jpg"),
    "hip": str(IMG_SRC / "hipshot_market_1795791910679.jpg"),
    "prof": str(IMG_SRC / "profileview_window_1795791910681.jpg"),
    "threeq": str(IMG_SRC / "threequarter_editorial_1795791910493.jpg"),
    "back": str(IMG_SRC / "backview_mountains_1795791967221.jpg"),
    "snorri": str(IMG_SRC / "snorricam_night_1795791910337.jpg"),
    "peep": str(IMG_SRC / "peephole_door_1795791967068.jpg"),
    "crane": str(IMG_SRC / "craneshot_stage_1795791909710.jpg"),
    "dash": str(IMG_SRC / "dashcam_rainy_road_1795791910379.jpg"),
    "body": str(IMG_SRC / "bodycam_corridor_1795791992430.jpg"),
    "mirror": str(IMG_SRC / "mirrorselfie_camera_1795791910523.jpg"),
    "iris": str(IMG_SRC / "extremecloseup_iris_1795791909824.jpg"),
    "sym": str(IMG_SRC / "symmetry_palace_1795791992121.jpg"),
    "gold": str(IMG_SRC / "goldenhour_field_1795791992604.jpg"),
    "blue": str(IMG_SRC / "bluehour_harbor_1795791993341.jpg"),
    "sil": str(IMG_SRC / "silhouette_cliff_1795791992722.jpg"),
    "candle": str(IMG_SRC / "candlelight_study_1795791994004.jpg"),
    "moon": str(IMG_SRC / "moonlight_forest_1795792027637.jpg"),
    "uv": str(IMG_SRC / "uvlight_club_1795791995191.jpg"),
    "noir": str(IMG_SRC / "noir_blinds_1795792025855.jpg"),
    "vint": str(IMG_SRC / "vintage_convertible_1795791995159.jpg"),
    "perf": str(IMG_SRC / "product_perfume_floating_1795792028043.jpg"),
    "head": str(IMG_SRC / "product_headphones_apple_1795792027366.jpg"),
    "expl": str(IMG_SRC / "product_exploded_camera_1795792027665.jpg"),
    "leap": str(IMG_SRC / "action_midair_leap_1795791910950.jpg"),
    "splash": str(IMG_SRC / "action_splash_freeze_1795792026907.jpg"),
    "train": str(IMG_SRC / "action_motionblur_train_1795792027327.jpg"),
    "lib": str(IMG_SRC / "surreal_floating_library_1795791910222.jpg"),
    "portal": str(IMG_SRC / "surreal_portal_desert_1795792027222.jpg"),
    "gmoon": str(IMG_SRC / "surreal_giant_moon_1795792027462.jpg"),
    "ed": str(IMG_SRC / "editorial_fashion_desert_1795792087785.jpg"),
    "bts": str(IMG_SRC / "bts_film_set_1795792087964.jpg"),
    "rig": str(IMG_SRC / "bts_lighting_rig_1795792026904.jpg"),
    "water": str(IMG_SRC / "exp_underwater_diver_1795792027344.jpg"),
    "prism": str(IMG_SRC / "exp_prism_portrait_1795792027535.jpg"),
    "astro": str(IMG_SRC / "extras_astrophotography_1795792027869.jpg"),
    "lp": str(IMG_SRC / "extras_lightpainting_1795792087682.jpg"),
    "dew": str(IMG_SRC / "macro_dew_leaf_1795792143088.jpg"),
    "over": str(IMG_SRC / "overcast_nordic_beach_1795792145175.jpg"),
    "hkey": str(IMG_SRC / "highkey_minimal_portrait_1795792145020.jpg"),
    "glass": str(IMG_SRC / "throughglass_rainy_cafe_1795792148551.jpg"),
}

W, H = 586, 434
FONT_MONO = "/usr/share/fonts/truetype/jetbrains-mono/JetBrainsMono-Bold.ttf"


def run_convert(args):
    final_args = []
    for a in args:
        if a == "-pointsize":
            final_args.extend(["-font", FONT_MONO, a])
        else:
            final_args.append(a)
    cmd = ["convert"] + final_args
    res = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
    if res.returncode != 0:
        raise RuntimeError(f"ImageMagick failed: {' '.join(cmd)}\n{res.stderr}")


def cover(src, extra=None):
    cmd = [src, "-resize", f"{W}x{H}^", "-gravity", "Center", "-extent", f"{W}x{H}"]
    if extra:
        cmd.extend(extra)
    return cmd


def ed_clean(extra=None):
    # Remove both the left white editorial spine (~8%) and the right-edge crew (~13%) while keeping top headroom
    cmd = [BASES["ed"], "-gravity", "West", "-chop", "8%x0", "-gravity", "East", "-chop", "13%x0", "+repage", "-resize", f"{W}x{H}^", "-gravity", "North", "-extent", f"{W}x{H}"]
    if extra:
        cmd.extend(extra)
    return cmd


def build_recipes():
    B = BASES
    r = {}

    # === 1. Câmera e ângulos (21) — 21 completely distinct photographs ===
    r["lowangle"] = cover(B["low"], ["-modulate", "102,106,100"])
    r["highangle"] = cover(B["high"], ["-modulate", "100,105,100"])
    r["eyelevel"] = cover(B["eye"], ["-modulate", "102,104,100"])
    r["dutchangle"] = cover(B["dutch"], ["-modulate", "100,108,100"])
    r["OTS"] = cover(B["ots"], ["-modulate", "102,105,100"])
    r["POV"] = cover(B["pov"], ["-modulate", "100,106,100"])
    r["wormsview"] = cover(B["worms"], ["-modulate", "102,108,100"])
    r["birdsview"] = cover(B["birds"], ["-modulate", "100,105,100"])
    r["droneview"] = cover(B["drone"], ["-modulate", "102,106,100"])
    r["isometric"] = cover(B["iso"], ["-modulate", "102,105,100"])
    r["groundlevel"] = cover(B["ground"], ["-modulate", "100,108,100"])
    r["hipshot"] = cover(B["hip"], ["-modulate", "100,104,100"])
    r["profileview"] = cover(B["prof"], ["-modulate", "102,102,100"])
    r["threequarterview"] = cover(B["threeq"], ["-modulate", "102,104,100"])
    r["backview"] = cover(B["back"], ["-modulate", "102,106,100"])
    r["snorricam"] = cover(B["snorri"], ["-modulate", "100,108,100"])
    r["peephole"] = cover(B["peep"], ["-modulate", "100,104,100"])
    r["craneshot"] = cover(B["crane"], ["-modulate", "102,106,100"])
    r["dashcam"] = cover(B["dash"], ["-modulate", "100,104,100"])
    r["bodycam"] = cover(B["body"], ["-modulate", "100,100,100"])
    r["mirrorselfie"] = cover(B["mirror"], ["-modulate", "102,104,100"])

    # === 2. Enquadramento (25) ===
    r["closeup"] = [B["threeq"], "-resize", "940x705^", "-gravity", "North", "-crop", f"{W}x{H}+15+25", "+repage", "-modulate", "102,104,100"]
    r["extremecloseup"] = cover(B["iris"], ["-sharpen", "0x1.0"])
    r["mediumshot"] = [B["vint"], "-resize", "800x600^", "-gravity", "West", "-crop", f"{W}x{H}+25+15", "+repage", "-modulate", "102,105,100"]
    r["fullbody"] = ed_clean(["-modulate", "102,106,100"])
    r["wideframe"] = cover(B["over"], ["-modulate", "102,102,100"])
    r["symmetry"] = cover(B["sym"], ["-modulate", "102,104,100"])
    r["centerframe"] = [B["sil"], "-resize", "660x495^", "-gravity", "Center", "-extent", f"{W}x{H}", "-vignette", "0x20"]
    r["ruleofthirds"] = cover(B["gold"], ["-stroke", "#ffffff44", "-strokewidth", "1", "-draw", f"line {W//3},0 {W//3},{H} line {2*W//3},0 {2*W//3},{H} line 0,{H//3} {W},{H//3} line 0,{2*H//3} {W},{2*H//3}"])
    r["negativeSpace"] = cover(B["hkey"], ["-modulate", "102,96,100"])
    r["foregroundframe"] = [B["glass"], "-resize", "680x510^", "-gravity", "East", "-extent", f"{W}x{H}"]
    r["cowboyshot"] = [B["neon"], "-resize", "840x630^", "-gravity", "West", "-crop", f"{W}x{H}+15-10", "+repage"]
    r["establishing"] = cover(B["blue"], ["-modulate", "102,108,100"])
    r["twoshot"] = [B["ots"], "-resize", "720x540^", "-gravity", "Center", "-extent", f"{W}x{H}", "-modulate", "102,104,100"]
    r["ultrawide"] = [B["drone"], "-resize", f"{W}x310^", "-gravity", "Center", "-extent", f"{W}x310", "-background", "#050507", "-gravity", "Center", "-extent", f"{W}x{H}"]
    r["splitdiopter"] = [B["candle"], "-resize", f"{W}x{H}^", "-gravity", "Center", "-extent", f"{W}x{H}", "(", B["moon"], "-resize", f"{W}x{H}^", "-gravity", "Center", "-extent", f"{W}x{H}", "-crop", f"{W//2}x{H}+{W//2}+0", "+repage", ")", "-gravity", "East", "-composite", "-stroke", "#ffffff33", "-draw", f"line {W//2},0 {W//2},{H}"]
    r["shallowdof"] = [B["hip"], "-resize", "820x615^", "-gravity", "Center", "-extent", f"{W}x{H}", "(", "-clone", "0", "-blur", "0x5.5", ")", "(", "-size", f"{W}x{H}", "radial-gradient:white-black", ")", "-compose", "Over", "-composite"]
    r["xpan"] = [B["back"], "-resize", f"{W}x226^", "-gravity", "Center", "-extent", f"{W}x226", "-background", "#08080a", "-gravity", "Center", "-extent", f"{W}x{H}"]
    r["macro"] = cover(B["dew"], ["-sharpen", "0x1.2"])
    r["mediumcloseup"] = [B["prof"], "-resize", "760x570^", "-gravity", "Center", "-crop", f"{W}x{H}+0-20", "+repage"]
    r["insertshot"] = [B["eye"], "-resize", "1040x780^", "-gravity", "SouthWest", "-crop", f"{W}x{H}+85+50", "+repage", "-sharpen", "0x1.0"]
    r["framewithinframe"] = [B["iso"], "-resize", "720x540^", "-gravity", "Center", "-extent", f"{W}x{H}", "-fill", "none", "-stroke", "#0b0c10", "-strokewidth", "32", "-draw", f"rectangle 18,18 {W-18},{H-18}"]
    r["leadinglines"] = [B["dutch"], "-resize", "700x525^", "-distort", "SRT", "14", "-gravity", "Center", "-crop", f"{W}x{H}+0+0", "+repage", "-contrast-stretch", "1%x1%"]
    r["deepfocus"] = cover(B["worms"], ["-sharpen", "0x1.4", "-contrast-stretch", "1%x1%"])
    r["50mm"] = [B["bts"], "-resize", "680x510^", "-gravity", "West", "-extent", f"{W}x{H}"]
    r["85mm"] = [B["port"], "-resize", "820x615^", "-gravity", "Center", "-crop", f"{W}x{H}+0-25", "+repage"]

    # === 3. Looks de cinema (16) ===
    r["cinematic"] = [B["neon"], "-resize", f"{W}x324^", "-gravity", "Center", "-extent", f"{W}x324", "-modulate", "100,115,96", "-background", "#050608", "-gravity", "Center", "-extent", f"{W}x{H}"]
    r["filmstill"] = [B["glass"], "-resize", f"{W}x342^", "-gravity", "Center", "-extent", f"{W}x342", "-modulate", "102,96,98", "-background", "#07080a", "-gravity", "Center", "-extent", f"{W}x{H}"]
    r["anamorphic"] = [B["crane"], "-resize", f"{W}x266^", "-gravity", "Center", "-extent", f"{W}x266", "-fill", "#38bdf866", "-draw", f"rectangle 0,130 {W},134", "-blur", "0x1.8", "-background", "#040507", "-gravity", "Center", "-extent", f"{W}x{H}"]
    r["imax"] = cover(B["back"], ["-sharpen", "0x1.3", "-modulate", "104,116,100"])
    r["noir"] = cover(B["noir"], ["-colorspace", "Gray", "-sigmoidal-contrast", "6,48%"])
    r["neonnoir"] = cover(B["snorri"], ["-modulate", "96,138,106", "-sigmoidal-contrast", "6,50%"])
    r["vintagefilm"] = cover(B["vint"], ["-modulate", "104,84,104", "-fill", "#d9770624", "-colorize", "12%", "+level", "6%,96%"])
    r["70scinema"] = cover(B["ots"], ["-modulate", "100,86,106", "-fill", "#b4530938", "-colorize", "16%", "+noise", "Gaussian"])
    r["80saction"] = cover(B["pov"], ["-modulate", "104,132,96", "-sigmoidal-contrast", "7,45%", "-fill", "#f973162a", "-colorize", "10%"])
    r["indiefilm"] = cover(B["over"], ["-modulate", "104,84,102", "+level", "8%,94%"])
    r["technicolor"] = ed_clean(["-modulate", "102,145,100", "-sigmoidal-contrast", "5,50%"])
    r["giallo"] = cover(B["peep"], ["-modulate", "98,135,100", "-fill", "#dc262655", "-colorize", "28%", "-sigmoidal-contrast", "6,50%"])
    r["frenchnewwave"] = cover(B["mirror"], ["-colorspace", "Gray", "-sigmoidal-contrast", "5,48%", "+noise", "Impulse"])
    r["stepprinting"] = cover(B["train"], ["(", "-clone", "0", "-roll", "+20-6", ")", "-compose", "Screen", "-define", "compose:args=40", "-composite", "-modulate", "100,115,100"])
    r["documentary"] = cover(B["hip"], ["-modulate", "100,88,100"])
    r["foundfootage"] = cover(B["body"], ["-modulate", "96,78,102", "-blur", "0x0.6", "+noise", "Gaussian", "-fill", "#ef4444", "-draw", "circle 28,28 34,28", "-fill", "#ffffff", "-pointsize", "13", "-annotate", "+44+32", "REC 00:03:17"])

    # === 4. Luz (24) ===
    r["goldenhour"] = cover(B["gold"], ["-modulate", "103,112,100"])
    r["bluehour"] = cover(B["blue"], ["-modulate", "98,110,100"])
    r["hardlight"] = ed_clean(["-sigmoidal-contrast", "7,48%", "-sharpen", "0x1.0"])
    r["softlight"] = cover(B["hkey"], ["-modulate", "104,92,100"])
    r["rimlight"] = cover(B["sil"], ["-modulate", "108,116,100", "-sharpen", "0x1.0"])
    r["backlight"] = [B["back"], "-resize", "760x570^", "-gravity", "Center", "-extent", f"{W}x{H}", "(", "-size", f"{W}x{H}", "radial-gradient:#fef3c799-#00000000", ")", "-compose", "Screen", "-composite", "-modulate", "104,114,100"]
    r["silhouette"] = cover(B["sil"], ["-level", "20%,86%,0.72", "-modulate", "96,120,100"])
    r["chiaroscuro"] = cover(B["port"], ["-sigmoidal-contrast", "8,44%", "-level", "6%,96%,0.92"])
    r["spotlight"] = [B["crane"], "-resize", "820x615^", "-gravity", "Center", "-extent", f"{W}x{H}", "(", "-size", f"{W}x{H}", "radial-gradient:white-#050608", ")", "-compose", "Multiply", "-composite"]
    r["practicallight"] = [B["glass"], "-resize", "720x540^", "-gravity", "Center", "-extent", f"{W}x{H}", "-modulate", "102,110,100"]
    r["gelledlight"] = cover(B["prism"], ["(", "-size", f"{W}x{H}", "gradient:#ec4899-#3b82f6", "-rotate", "90", "-resize", f"{W}x{H}!", ")", "-compose", "Overlay", "-composite", "-modulate", "100,118,100"])
    r["gobo"] = cover(B["noir"], ["-modulate", "100,105,100"])
    r["candlelight"] = cover(B["candle"], ["-modulate", "100,115,100"])
    r["moonlight"] = cover(B["moon"], ["-modulate", "98,104,100"])
    r["uvlight"] = cover(B["uv"], ["-modulate", "104,118,100"])
    r["rembrandt"] = [B["port"], "-resize", "760x570^", "-gravity", "North", "-crop", f"{W}x{H}+0+10", "+repage"]
    r["butterfly"] = [B["threeq"], "-resize", "800x600^", "-gravity", "North", "-crop", f"{W}x{H}+10+15", "+repage", "-modulate", "105,96,100"]
    r["splitlight"] = [B["prof"], "-resize", "760x570^", "-gravity", "Center", "-extent", f"{W}x{H}", "-sigmoidal-contrast", "8,45%"]
    r["clamshell"] = [B["hkey"], "-resize", "940x705^", "-gravity", "North", "-crop", f"{W}x{H}+0+22", "+repage", "-modulate", "106,96,100"]
    r["ringlight"] = cover(B["mirror"], ["-modulate", "108,106,100", "-stroke", "#ffffff99", "-strokewidth", "2.5", "-fill", "none", "-draw", f"circle {W//2},{H//2} {W//2+125},{H//2}", "-blur", "0x0.4"])
    r["windowlight"] = cover(B["prof"], ["-modulate", "104,98,100"])
    r["dappledlight"] = [B["worms"], "-resize", "760x570^", "-gravity", "Center", "-extent", f"{W}x{H}", "-fill", "#fde68a33", "-colorize", "14%"]
    r["firelight"] = [B["candle"], "-resize", "840x630^", "-gravity", "SouthWest", "-extent", f"{W}x{H}", "-fill", "#dc262655", "-colorize", "22%", "-modulate", "100,135,100"]
    r["overcast"] = cover(B["over"], ["-modulate", "104,78,102"])

    # === 5. Produto e anúncio (10) ===
    r["producthero"] = cover(B["prod"])
    r["luxuryad"] = cover(B["perf"], ["-modulate", "102,110,100"])
    r["applestyle"] = cover(B["head"], ["-modulate", "106,92,100", "-sharpen", "0x1.2"])
    r["billboard"] = [B["vint"], "-resize", "720x540^", "-gravity", "East", "-crop", f"{W}x{H}+0+0", "+repage", "-fill", "#0d0f14cc", "-draw", f"rectangle 0,0 165,{H}"]
    r["editorialad"] = ed_clean(["-bordercolor", "#e8ebf0", "-border", "12", "-resize", f"{W}x{H}!"])
    r["beautyshot"] = [B["threeq"], "-resize", "980x735^", "-gravity", "North", "-crop", f"{W}x{H}+20+30", "+repage", "-modulate", "108,98,100", "-blur", "0x0.3"]
    r["floatingproduct"] = [B["perf"], "-resize", "760x570^", "-gravity", "Center", "-extent", f"{W}x{H}", "-modulate", "104,114,100"]
    r["macroproduct"] = [B["prod"], "-resize", "1180x885^", "-gravity", "Center", "-crop", f"{W}x{H}+0+10", "+repage", "-sharpen", "0x1.5"]
    r["explodedview"] = cover(B["expl"], ["-sharpen", "0x1.2"])
    r["packshot"] = [B["head"], "-resize", "680x510^", "-gravity", "Center", "-extent", f"{W}x{H}", "-modulate", "104,88,100"]

    # === 6. Ação e movimento (10) ===
    r["freezeaction"] = cover(B["splash"], ["-sharpen", "0x1.4"])
    r["motionblur"] = cover(B["train"], ["-motion-blur", "0x8+6"])
    r["speedramp"] = cover(B["pov"], ["-radial-blur", "5", "-modulate", "102,114,100"])
    r["midair"] = cover(B["leap"], ["-modulate", "102,108,100"])
    r["impactframe"] = [B["splash"], "-resize", "860x645^", "-gravity", "Center", "-extent", f"{W}x{H}", "-radial-blur", "4", "-sigmoidal-contrast", "6,50%"]
    r["windblown"] = [B["ed"], "-gravity", "East", "-crop", "91%x100%+0+0", "+repage", "-resize", "780x585^", "-gravity", "North", "-crop", f"{W}x{H}-20+20", "+repage"]
    r["runningframe"] = cover(B["snorri"], ["-motion-blur", "0x12+0"])
    r["jumpcutframe"] = cover(B["dutch"], ["(", "-clone", "0", "-roll", "+32+0", ")", "-compose", "Blend", "-define", "compose:args=45", "-composite"])
    r["collision"] = [B["leap"], "-resize", "760x570^", "-gravity", "Center", "-extent", f"{W}x{H}", "-radial-blur", "5", "-fill", "#fbbf242a", "-colorize", "12%"]
    r["chaosframe"] = cover(B["uv"], ["-distort", "SRT", "8", "-motion-blur", "0x10+20", "-modulate", "100,122,100"])

    # === 7. Surreal (10) ===
    r["impossibleangle"] = cover(B["lib"], ["-modulate", "104,108,100"])
    r["gravityoff"] = cover(B["perf"], ["-rotate", "180", "-modulate", "102,108,105"])
    r["giantobject"] = cover(B["gmoon"], ["-modulate", "102,108,100"])
    r["miniworld"] = cover(B["birds"], ["-distort", "Arc", "200", "-background", "#0d0e12", "-gravity", "Center", "-extent", f"{W}x{H}"])
    r["mirrorworld"] = cover(B["ground"], ["(", "-clone", "0", "-crop", f"{W}x{H//2}+0+0", "+repage", "-flip", ")", "-gravity", "South", "-composite"])
    r["dreamlogic"] = cover(B["portal"], ["-blur", "0x1.5", "-modulate", "106,118,106", "-fill", "#c084fc2a", "-colorize", "14%"])
    r["infinite"] = cover(B["sym"], ["(", "-clone", "0", "-resize", "66%", ")", "-gravity", "Center", "-composite", "(", "-clone", "0", "-resize", "42%", ")", "-gravity", "Center", "-composite", "(", "-clone", "0", "-resize", "26%", ")", "-gravity", "Center", "-composite"])
    r["portal"] = cover(B["portal"], ["-modulate", "102,110,100"])
    r["scaleillusion"] = [B["gmoon"], "-resize", "760x570^", "-gravity", "South", "-extent", f"{W}x{H}"]
    r["realityshift"] = cover(B["lib"], ["-swirl", "58", "-modulate", "102,115,105"])

    # === 8. Foto e editorial (17) ===
    r["fashioneditorial"] = ed_clean(["-modulate", "102,94,98", "-sigmoidal-contrast", "4,48%"])
    r["streetphoto"] = cover(B["hip"], ["-colorspace", "Gray", "-sigmoidal-contrast", "6,50%"])
    r["paparazzi"] = [B["neon"], "-resize", "920x690^", "-gravity", "West", "-crop", f"{W}x{H}+20-15", "+repage", "+noise", "Gaussian", "-modulate", "108,88,100"]
    r["polaroid"] = [B["vint"], "-resize", "470x340^", "-gravity", "Center", "-extent", "470x340", "-modulate", "105,84,102", "-fill", "#fef3c722", "-colorize", "12%", "-bordercolor", "#f4f4f5", "-border", "24x20", "-gravity", "South", "-splice", "0x42", "-background", "#f4f4f5", "-resize", f"{W}x{H}!"]
    r["35mm"] = cover(B["eye"], ["+noise", "Gaussian", "-attenuate", "0.28", "-modulate", "102,96,100"])
    r["mediumformat"] = cover(B["threeq"], ["-modulate", "104,106,100", "-sharpen", "0x0.8"])
    r["disposablecam"] = cover(B["uv"], ["-modulate", "105,112,104", "-fill", "#10b98122", "-colorize", "14%", "-vignette", "0x32"])
    r["contactsheet"] = [
        B["low"], "-resize", "260x190^", "-gravity", "Center", "-extent", "260x190",
        "(", B["high"], "-resize", "260x190^", "-gravity", "Center", "-extent", "260x190", ")",
        "(", B["vint"], "-resize", "260x190^", "-gravity", "Center", "-extent", "260x190", ")",
        "(", B["port"], "-resize", "260x190^", "-gravity", "Center", "-extent", "260x190", ")",
        "-background", "#090a0d", "-smush", "12", "-resize", f"{W}x{H}", "-background", "#090a0d", "-gravity", "Center", "-extent", f"{W}x{H}"
    ]
    r["lookbook"] = cover(B["hkey"], ["-modulate", "104,88,100"])
    r["coverstory"] = cover(B["port"], ["-stroke", "#f59e0b", "-strokewidth", "2", "-fill", "none", "-draw", f"rectangle 16,16 {W-16},{H-16}"])
    r["monochrome"] = cover(B["over"], ["-colorspace", "Gray", "-contrast-stretch", "2%x2%"])
    r["lomography"] = cover(B["blue"], ["-modulate", "100,145,104", "-vignette", "0x48"])
    r["directflash"] = cover(B["mirror"], ["-modulate", "110,104,100", "-sigmoidal-contrast", "6,55%", "-vignette", "0x24"])
    r["kodachrome"] = cover(B["gold"], ["-modulate", "100,122,98", "-fill", "#b91c1c22", "-colorize", "12%", "-sigmoidal-contrast", "5,50%"])
    r["cinestill800t"] = cover(B["neon"], ["-fill", "#0ea5e92a", "-colorize", "14%", "-fill", "#ef444444", "-draw", "circle 170,120 195,120", "-blur", "0x0.5"])
    r["digicam"] = [B["ots"], "-resize", "320x236", "-resize", f"{W}x{H}^", "-gravity", "Center", "-extent", f"{W}x{H}", "-sharpen", "0x1.3", "-fill", "#f59e0b", "-pointsize", "13", "-annotate", f"+{W-105}+{H-18}", "'04 11 27"]
    r["photobooth"] = [
        B["eye"], "-resize", "240x185^", "-gravity", "Center", "-extent", "240x185",
        "(", B["threeq"], "-resize", "240x185^", "-gravity", "North", "-extent", "240x185", ")",
        "+append", "-background", "#f8fafc", "-bordercolor", "#f8fafc", "-border", "16",
        "-resize", f"{W}x{H}", "-background", "#14161c", "-gravity", "Center", "-extent", f"{W}x{H}"
    ]

    # === 9. Bastidores (10) ===
    r["BTS"] = cover(B["bts"])
    r["behindthescenes"] = [B["ed"], "-gravity", "East", "-crop", "55%x100%+0+0", "+repage", "-resize", f"{W}x{H}^", "-gravity", "Center", "-extent", f"{W}x{H}", "-modulate", "100,92,100"]
    r["setphoto"] = cover(B["crane"], ["-modulate", "102,94,100"])
    r["camerarig"] = [B["expl"], "-resize", "760x570^", "-gravity", "Center", "-extent", f"{W}x{H}", "-modulate", "98,82,102", "-stroke", "#ffffffaa", "-strokewidth", "2", "-fill", "none", "-draw", f"rectangle 120,70 {W-120},{H-70} line {W//2-14},{H//2} {W//2+14},{H//2} line {W//2},{H//2-14} {W//2},{H//2+14}"]
    r["lightingrig"] = cover(B["rig"])
    r["directorview"] = cover(B["bts"], ["-stroke", "#ffffffcc", "-strokewidth", "2", "-fill", "none", "-draw", f"rectangle 40,34 {W-40},{H-34} rectangle 70,56 {W-70},{H-56}", "-fill", "#ffffff", "-pointsize", "12", "-annotate", "+50+52", "2.39:1  24FPS  ISO 800"])
    r["videovillage"] = cover(B["rig"], ["-bordercolor", "#1f2937", "-border", "24", "-resize", f"{W}x{H}!", "-fill", "#22c55e", "-pointsize", "12", "-annotate", "+36+42", "SDI-1  LOG-C  LUT ON"])
    r["studiofloor"] = [B["prod"], "-resize", "760x570^", "-gravity", "South", "-extent", f"{W}x{H}", "-modulate", "96,84,100"]
    r["beforeafter"] = cover(B["blue"], ["(", "-clone", "0", "-crop", f"{W//2}x{H}+0+0", "+repage", "-modulate", "92,42,100", ")", "-gravity", "West", "-composite", "-stroke", "#ffffff", "-strokewidth", "2", "-draw", f"line {W//2},0 {W//2},{H}"])
    r["makingof"] = [B["bts"], "-resize", "780x585^", "-gravity", "East", "-extent", f"{W}x{H}", "-fill", "#00000088", "-draw", f"rectangle 0,{H-34} {W},{H}", "-fill", "#e2e8f0", "-pointsize", "12", "-annotate", f"+16+{H-13}", "SCENE 14  TAKE 03  CAM A"]

    # === 10. Experimentos (26) ===
    r["fisheye"] = cover(B["birds"], ["-distort", "Barrel", "0.52 0.0 0.0 0.85"])
    r["tinyplanet"] = cover(B["drone"], ["-virtual-pixel", "Black", "-distort", "Arc", "360", "-resize", f"{W}x{H}", "-background", "#0d0e12", "-gravity", "Center", "-extent", f"{W}x{H}"])
    r["reflection"] = [B["ground"], "-resize", "760x570^", "-gravity", "South", "-extent", f"{W}x{H}", "-flip", "-modulate", "102,115,100"]
    r["throughglass"] = cover(B["glass"])
    r["underwater"] = cover(B["water"])
    r["xraystyle"] = cover(B["dew"], ["-colorspace", "Gray", "-negate", "-edge", "1", "-fill", "#06b6d4", "-tint", "130"])
    r["thermal"] = cover(B["leap"], ["-colorspace", "Gray", "(", "-size", "1x256", "gradient:#facc15-#ef4444", "-size", "1x256", "gradient:#ef4444-#7e22ce", "-size", "1x256", "gradient:#7e22ce-#0f172a", "-append", ")", "-clut"])
    r["blueprint"] = cover(B["iso"], ["-colorspace", "Gray", "-edge", "1", "-negate", "-fill", "#1d4ed8", "-colorize", "75%", "-negate", "-fill", "#1e3a8a", "-tint", "100"])
    r["cutaway"] = cover(B["expl"], ["(", "-clone", "0", "-crop", f"{W//2}x{H}+{W//2}+0", "+repage", "-edge", "2", "-fill", "#38bdf8", "-tint", "120", ")", "-gravity", "East", "-composite"])
    r["conceptart"] = cover(B["portal"], ["-paint", "3", "-modulate", "102,118,100"])
    r["infrared"] = cover(B["worms"], ["-modulate", "105,135,165", "-fill", "#ec489944", "-colorize", "22%"])
    r["wetplate"] = cover(B["prof"], ["-colorspace", "Gray", "-sepia-tone", "75%", "-vignette", "0x55", "+noise", "Impulse"])
    r["cyanotype"] = cover(B["dew"], ["-colorspace", "Gray", "-fill", "#1e40af", "-tint", "115"])
    r["vhs"] = cover(B["dash"], ["-channel", "R", "-roll", "+5+0", "+channel", "-channel", "B", "-roll", "-5+0", "+channel", "-fill", "#ffffff", "-pointsize", "15", "-annotate", "+24+36", "PLAY  ►  SP"])
    r["cctv"] = cover(B["body"], ["-colorspace", "Gray", "+noise", "Gaussian"])
    r["nightvision"] = cover(B["moon"], ["-colorspace", "Gray", "-fill", "#22c55e", "-tint", "125", "+noise", "Gaussian", "-vignette", "0x42"])
    r["pinhole"] = cover(B["low"], ["-blur", "0x2.0", "-vignette", "0x62"])
    r["stopmotion"] = cover(B["iso"], ["-posterize", "14", "-modulate", "105,120,100"])
    r["probelens"] = [B["dew"], "-resize", "980x735^", "-gravity", "Center", "-extent", f"{W}x{H}", "-distort", "Barrel", "0.26 0 0 1.0"]
    r["swirlybokeh"] = cover(B["gold"], ["-swirl", "38", "-blur", "0x0.5"])
    r["freelensing"] = cover(B["eye"], ["-blur", "0x1.3", "-fill", "#f59e0b44", "-draw", f"rectangle 0,0 85,{H}"])
    r["prism"] = cover(B["prism"])
    r["daguerreotype"] = cover(B["port"], ["-colorspace", "Gray", "-sepia-tone", "60%", "-contrast-stretch", "3%x3%", "-vignette", "0x45"])
    r["platinumprint"] = cover(B["back"], ["-colorspace", "Gray", "+level", "12%,90%"])
    r["solarization"] = cover(B["threeq"], ["-colorspace", "Gray", "-solarize", "48%"])
    r["photogram"] = cover(B["head"], ["-colorspace", "Gray", "-negate", "-threshold", "52%"])

    # === 11. Extras (15) ===
    r["longexposure"] = cover(B["blue"], ["-motion-blur", "0x18+90", "-modulate", "104,122,100"])
    r["tiltshift"] = cover(B["birds"], ["-modulate", "105,135,100", "(", "-clone", "0", "-blur", "0x5", ")", "(", "-size", f"{W}x{H}", "gradient:white-black", "-solarize", "50%", "-level", "0%,50%", "-negate", ")", "-compose", "Over", "-composite"])
    r["doubleexposure"] = cover(B["prof"], ["(", B["worms"], "-resize", f"{W}x{H}^", "-gravity", "Center", "-extent", f"{W}x{H}", ")", "-compose", "Screen", "-define", "compose:args=58", "-composite"])
    r["highkey"] = cover(B["hkey"], ["-modulate", "112,86,100"])
    r["lowkey"] = cover(B["candle"], ["-modulate", "76,92,100", "-level", "12%,88%,0.75"])
    r["volumetric"] = cover(B["moon"], ["(", "-size", f"{W}x{H}", "gradient:#fef08a55-#00000000", "-rotate", "25", "-resize", f"{W}x{H}!", ")", "-compose", "Screen", "-composite"])
    r["caustics"] = [B["water"], "-resize", "800x600^", "-gravity", "North", "-extent", f"{W}x{H}", "-sharpen", "0x1.3", "-modulate", "108,118,100"]
    r["telephoto"] = [B["low"], "-resize", "1060x795^", "-gravity", "Center", "-crop", f"{W}x{H}+0-40", "+repage"]
    r["flatlay"] = cover(B["birds"], ["-modulate", "106,110,100"])
    r["duotone"] = cover(B["threeq"], ["-colorspace", "Gray", "+level-colors", "#1e1b4b,#f59e0b"])
    r["halftone"] = cover(B["vint"], ["-colorspace", "Gray", "-ordered-dither", "h8x8a"])
    r["handheld"] = [B["bts"], "-resize", "680x510^", "-distort", "SRT", "-4", "-gravity", "Center", "-crop", f"{W}x{H}+0+0", "+repage", "-motion-blur", "0x3+15"]
    r["astrophotography"] = cover(B["astro"], ["-modulate", "104,110,100"])
    r["lightpainting"] = cover(B["lp"], ["-modulate", "104,112,100"])
    r["crossprocess"] = cover(B["drone"], ["-modulate", "102,135,108", "-fill", "#10b9812a", "-colorize", "14%", "-sigmoidal-contrast", "6,50%"])

    return r


def main():
    for key, p in BASES.items():
        if not Path(p).exists():
            raise FileNotFoundError(f"Missing base image {key}: {p}")

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    recipes = build_recipes()
    assert len(recipes) == 184, f"Expected 184 recipes, got {len(recipes)}"

    def build_one(item):
        cid, args = item
        out_path = OUT_DIR / f"{cid}.jpg"
        run_convert(args + ["-strip", "-quality", "86", str(out_path)])
        return cid

    with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
        results = list(pool.map(build_one, recipes.items()))

    print(f"Generated {len(results)} images in {OUT_DIR}")


if __name__ == "__main__":
    main()
