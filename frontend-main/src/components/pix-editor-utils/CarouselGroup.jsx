import React from "react";
import LinkCard from "../common/LinkCard";
import ImageCard from "../common/ImageCard";
import { ensureHttpsUrl } from "../common/urlHelpers";

export default function CarouselGroup({ items, groupIdx, showInfo, setShowInfo, collectionRefs, designStyle }) {
  // Debug: Log items to verify data
  // console.log(`CarouselGroup rendering, groupIdx: ${groupIdx}, items:`,  items);

  if (!items || items.length === 0) {
    console.warn("CarouselGroup: No items provided");
    return <div className="text-center text-gray-600 py-4">No content to display</div>;
  }

  if (items.length === 1) {
    const item = items[0];
    // console.log("Rendering single item:", item);

    // Validate item structure
    if (!item.collection || !item.collection.type) {
      console.error("Invalid item structure:", item);
      return <div className="text-center text-red-600 py-4">Invalid item data</div>;
    }

    return (
      <div
        className="flex justify-center items-center w-full"
        // style={{ minHeight: 280 }}
        onMouseEnter={() => item.showInfoTip && setShowInfo(`${groupIdx}-0`)}
        onMouseLeave={() => setShowInfo(null)}
      >
        {item.showInfoTip && showInfo === `${groupIdx}-0` && (
          <div className="absolute top-2 right-2 bg-gray-800 text-white text-xs px-2 py-1 rounded shadow-md z-10">
            {item.collection.type === "link" ? "Add a link to redirect" : "Add content to display"}
          </div>
        )}
        <div
          className="w-full max-w-xs"
        // style={{ minHeight: 200 }}
        >
          {item.collection.type === "link" && (
            <LinkCard
              type={item.layoutProps?.cardType === "normal" ? "bordered" : (item.layoutProps?.cardType || "bordered")}
              orientation={"vertical"}
              textAlign={item.layoutProps?.textAlignment || "left"}
              textColor={item.isManual ? item.manualProps?.textColor || "#000000" : "#FFFFFF"}
              fontFamily={item.isManual ? item.manualProps?.font || "Montserrat" : "Montserrat"}
              cardColor={item.isManual ? item.manualProps?.cardColor || "#ffffff" : "#605BFF"}
              boxStyle={item.isManual ? item.manualProps?.style || "solid" : "solid"}
              cardRadius={item.isManual ? item.manualProps?.radius || "no-radius" : item.collection.props?.cardRadius || "md"}
              href={ensureHttpsUrl(item.collection.props?.link)|| "#"}
              title={item.collection.props?.title || "Untitled Link"}
              caption={item.collection.props?.caption || ""}
              image={item.collection.props?.image || item.collection.mediaUrl || ""}
              isManual={item.isManual}
              imageRadius={item.collection.props?.imageRadius || "md"}
              source="MOBILEPREVIEWCARLINK"
              designStyle={designStyle}
              // designStyle={item.layoutProps?.designStyle || "style1"}
            />
          )}
          {item.collection.type === "image" && (
            <ImageCard
              filterType={item.layoutProps?.filter || "black"}
              textAlign={item.layoutProps?.textAlignment || "left"}
              aspectRatio={item.layoutProps?.aspectRatio || "16:9"}
              boxStyle={item.isManual ? item.manualProps?.style || "solid" : "solid"}
              Radius={item.isManual ? item.manualProps?.radius || "no-radius" : item.collection.props?.cardRadius || "md"}
              imageUrl={item.collection.props?.image || item.collection.mediaUrl || "/assets/default-image.jpg"}
              title={item.collection.props?.imageTitle || "Untitled Image"}
              caption={item.collection.props?.caption || ""}
              imageHeight="full"
              isManual={item.isManual}
              textColor={item.isManual ? item.manualProps?.textColor || "#000000" : "#FFFFFF"}
              fontFamily={item.isManual ? item.manualProps?.font || "Montserrat" : "Montserrat"}
              designStyle={designStyle}
            />
          )}
        </div>
      </div>
    );
  }

  // Horizontal scroll layout for multiple items
  return (
    <div
      className="w-full px-2"
    // style={{ minHeight: 280 }}
    >
      <div
        className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth"
        style={{
          scrollbarWidth: "thin",
          WebkitOverflowScrolling: "touch",
          msOverflowStyle: "none", // Hide scrollbar in Edge
        }}
      >
        <style jsx>{`
          div::-webkit-scrollbar {
            display: none;
          }
        `}</style>
        {items.map((item, idx) => {
          console.log(`Rendering carousel item ${idx}:`, item);

          // Validate item structure
          if (!item.collection || !item.collection.type) {
            console.error(`Invalid item structure at index ${idx}:`, item);
            return (
              <div
                key={idx}
                className="flex-shrink-0 w-64 snap-start text-center text-red-600 bg-white border border-red-200 rounded-lg p-4"
              >
                Invalid item data
              </div>
            );
          }

          return (
            <div
              key={idx}
              className="flex-shrink-0 w-52 h-[] snap-start relative rounded-lg"
              // style={{ minHeight: 200 }}
              onMouseEnter={() => item.showInfoTip && setShowInfo(`${groupIdx}-${idx}`)}
              onMouseLeave={() => setShowInfo(null)}
            >
              {item.showInfoTip && showInfo === `${groupIdx}-${idx}` && (
                <div className="absolute top-2 right-2 bg-gray-800 text-white text-xs px-2 py-1 rounded shadow-md z-10">
                  {item.collection.type === "link" ? "Add a link to redirect" : "Add content to display"}
                </div>
              )}
              {item.collection.type === "link" && (
                <LinkCard
                  type={item.layoutProps?.cardType === "normal" ? "bordered" : (item.layoutProps?.cardType || "bordered")}
                  orientation={"vertical"}
                  textAlign={item.layoutProps?.textAlignment || "left"}
                  textColor={item.isManual ? item.manualProps?.textColor || "#000000" : "#FFFFFF"}
                  fontFamily={item.isManual ? item.manualProps?.font || "Montserrat" : "Montserrat"}
                  cardColor={item.isManual ? item.manualProps?.cardColor || "#ffffff" : "#605BFF"}
                  boxStyle={item.isManual ? item.manualProps?.style || "solid" : "solid"}
                  cardRadius={item.isManual ? item.manualProps?.radius || "no-radius" : item.collection.props?.cardRadius || "md"}
                  href={ensureHttpsUrl(item.collection.props?.link) || "#"}
                  title={item.collection.props?.title || "Untitled Link"}
                  caption={item.collection.props?.caption || ""}
                  image={item.collection.props?.image || item.collection.mediaUrl || ""}
                  isManual={item.isManual}
                  imageRadius={item.collection.props?.imageRadius || "md"}
                  source="MOBILEPREVIEWCARLINK"
                  cardHeight="220px"
                  designStyle={designStyle}
                />
              )}
              {item.collection.type === "image" && (
                <ImageCard
                  filterType={item.layoutProps?.filter || "black"}
                  textAlign={item.layoutProps?.textAlignment || "left"}
                  aspectRatio={item.layoutProps?.aspectRatio || "16:9"}
                  boxStyle={item.isManual ? item.manualProps?.style || "solid" : "solid"}
                  Radius={item.isManual ? item.manualProps?.radius || "no-radius" : item.collection.props?.cardRadius || "md"}
                  imageUrl={item.collection.props?.image || item.collection.mediaUrl || "/assets/default-image.jpg"}
                  title={item.collection.props?.imageTitle || "Untitled Image"}
                  caption={item.collection.props?.caption || ""}
                  imageHeight="full"
                  isManual={item.isManual}
                  textColor={item.isManual ? item.manualProps?.textColor || "#000000" : "#FFFFFF"}
                  fontFamily={item.isManual ? item.manualProps?.font || "Montserrat" : "Montserrat"}
                  designStyle={designStyle}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}