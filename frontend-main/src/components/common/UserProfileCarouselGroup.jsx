import React from "react";
import LinkCard from "./LinkCard";
import ImageCard from "./ImageCard";
import { useDesign } from "../../contexts/DesignContext";
import { ensureHttpsUrl } from "../common/urlHelpers"

export default function UserProfileCarouselGroup({ items, groupIdx, showInfo, setShowInfo, designStyle }) {
  const { design } = useDesign();

  if (!items || items.length === 0) {
    console.warn("UserProfileCarouselGroup: No items provided");
    return <div className="text-center text-gray-600 py-4">No content to display</div>;
  }

  if (items.length === 1) {
    const item = items[0];
    if (!item.collection || !item.collection.component_type) {
      console.error("Invalid item structure:", item);
      return <div className="text-center text-red-600 py-4">Invalid item data</div>;
    }

    if (!["link", "image"].includes(item.collection.component_type)) {
      return (
        <div className="flex justify-center items-center w-full" style={{ minHeight: 200 }}>
          <div
            className="w-full bg-white border border-gray-300 rounded-lg p-4 text-center text-gray-600"
            style={{ minHeight: 200 }}
          >
            Unsupported component type: {item.collection.component_type}
          </div>
        </div>
      );
    }

    const isImageGrid = item.collection.component_type === 'link' && item.layoutProps?.layout === 'image-grid';

    return (
      <div
        className="flex justify-center items-center w-full"
        // style={{ minHeight: 200 }}
        onMouseEnter={() => item.showInfoTip && setShowInfo(groupIdx)}
        onMouseLeave={() => setShowInfo(null)}
      >
        <div
          className="w-full max-w-[520px] rounded-lg"
        // style={{ minHeight: 200 }}
        >
          {item.showInfoTip && showInfo === groupIdx && (
            <div className="absolute top-2 right-2 bg-gray-800 text-white text-xs px-2 py-1 rounded shadow-md z-10">
              {item.collection.component_type === 'link' ? 'Add a link to redirect' : 'Add content to display'}
            </div>
          )}
          {isImageGrid ? (
            <ImageCard
              filterType={item.layoutProps?.filter || "black"}
              textAlign={item.layoutProps?.textAlignment || "left"}
              aspectRatio={item.layoutProps?.aspectRatio || "16:9"}
              boxStyle={item.isManual ? item.manualProps?.properties?.style || "solid" : "solid"}
              Radius={item.isManual ? item.manualProps?.radius || "no-radius" : item.collection.layout_props?.cardRadius || "md"}
              imageUrl={item.collection.props?.image || item.collection.mediaUrl || item.collection.source_url || "/assets/default-image.jpg"}
              title={item.collection.props?.title || "Untitled Image"}
              caption={item.collection.props?.caption || ""}
              imageHeight="full"
              isManual={item.isManual}
              imageEffect="zoom"
              textColor={item.isManual ? item.manualProps?.properties?.textColor || "#000000" : "#FFFFFF"}
              fontFamily={item.isManual ? item.manualProps?.properties?.font || "Montserrat" : "Montserrat"}
              designStyle={designStyle}
            />
          ) : item.collection.component_type === "link" ? (
            <LinkCard
              type={item.layoutProps?.cardType === "normal" ? "bordered" : (item.layoutProps?.cardType || "bordered")}
              orientation={"vertical"}
              textAlign={item.layoutProps?.textAlignment || "left"}
              textColor={item.isManual ? item.manualProps?.properties?.textColor || "#000000" : "#FFFFFF"}
              fontFamily={item.isManual ? item.manualProps?.properties?.font || "Montserrat" : "Montserrat"}
              cardColor={item.isManual ? item.manualProps?.cardColor || '#ffffff' : (design?.link_block?.background || '#605BFF')}
              boxStyle={item.isManual ? item.manualProps?.style || "solid" : "solid"}
              cardRadius={item.isManual ? item.manualProps?.radius || "no-radius" : item.collection.layout_props?.cardRadius || "md"}
              href={ensureHttpsUrl(item.collection.props?.link || "#")}
              title={item.collection.props?.title || "Untitled Link"}
              caption={item.collection.props?.caption || ""}
              image={item.collection.props?.image || item.collection.mediaUrl || item.collection.source_url || ""}
              isManual={item.isManual}
              imageRadius={item.isManual ? item.manualProps?.properties?.radius || "no-radius" : item.collection.layout_props?.cardRadius || "md"}
              source="USERPROFILECARLINK"
              cardHeight="300px"
              designStyle={designStyle}
            />
          ) : (
            <ImageCard
              filterType={item.layoutProps?.filter || "black"}
              textAlign={item.layoutProps?.textAlignment || "left"}
              aspectRatio={item.layoutProps?.aspectRatio || "16:9"}
              boxStyle={item.isManual ? item.manualProps?.properties?.style || "solid" : "solid"}
              Radius={item.isManual ? item.manualProps?.properties?.radius || "no-radius" : item.collection.layout_props?.cardRadius || "md"}
              imageUrl={item.collection.props?.image || item.collection.mediaUrl || item.collection.source_url || "/assets/default-image.jpg"}
              title={item.collection.props?.imageTitle || "Untitled Image"}
              caption={item.collection.props?.caption || ""}
              imageHeight="full"
              isManual={item.isManual}
              imageEffect="zoom"
              textColor={item.isManual ? item.manualProps?.properties?.textColor || "#000000" : "#FFFFFF"}
              fontFamily={item.isManual ? item.manualProps?.properties?.font || "Montserrat" : "Montserrat"}
              designStyle={designStyle}
            />
          )}
        </div>
      </div>
    );
  }

  // --- Drag to scroll logic ---
  const scrollRef = React.useRef(null);
  const [isDragging, setIsDragging] = React.useState(false);
  const [dragStartX, setDragStartX] = React.useState(0);
  const [scrollStart, setScrollStart] = React.useState(0);

  // Mouse event handlers
  const handleMouseDown = (e) => {
    setIsDragging(true);
    setDragStartX(e.pageX);
    setScrollStart(scrollRef.current.scrollLeft);
    document.body.style.cursor = 'grabbing';
  };
  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const dx = e.pageX - dragStartX;
    scrollRef.current.scrollLeft = scrollStart - dx;
  };
  const handleMouseUp = () => {
    setIsDragging(false);
    document.body.style.cursor = '';
  };
  const handleMouseLeave = () => {
    setIsDragging(false);
    document.body.style.cursor = '';
  };

  React.useEffect(() => {
    if (!isDragging) return;
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  return (
    <div
      className="w-full px-4"
    // style={{ minHeight: 200 }}
    >
      <div
        ref={scrollRef}
        className="user-scrollbar flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth"
        style={{ WebkitOverflowScrolling: 'touch', scrollbarWidth: 'auto', cursor: isDragging ? 'grabbing' : 'grab' }}
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeave}
      >
        <style jsx>{`
          @media (max-width: 639px) {
            .user-scrollbar::-webkit-scrollbar {
              display: none;
            }
          }
          @media (min-width: 640px) {
            .user-scrollbar::-webkit-scrollbar {
              display: initial;
              height: 8px;
            }
          }
          .user-scrollbar {
            scrollbar-width: auto;
          }
          .user-scrollbar::-webkit-scrollbar-thumb {
            background: #00000044;
            border-radius: 10px;
          }
          .user-scrollbar::-webkit-scrollbar-track {
            background: #0000000F;
            border-radius: 10px;
          }
        `}</style>
        {items.map((item, idx) => {
          if (!item.collection || !item.collection.component_type) {
            console.error(`Invalid item structure at index ${idx}:`, item);
            return (
              <div
                key={idx}
                className="flex-shrink-0 w-[260px] snap-start text-center text-red-600 bg-white border border-red-300 rounded-lg p-4"
                style={{ minHeight: 200 }}
              >
                Invalid item data
              </div>
            );
          }

          if (!["link", "image"].includes(item.collection.component_type)) {
            return (
              <div
                key={idx}
                className="flex-shrink-0 w-[260px] snap-start text-center text-gray-600 bg-white border border-gray-300 rounded-lg p-4"
                style={{ minHeight: 200 }}
              >
                Unsupported component type: {item.collection.component_type}
              </div>
            );
          }

          const isImageGrid = item.collection.component_type === 'link' && item.layoutProps?.layout === 'image-grid';
          // console.log(`Rendering item at index ${idx}, isImageGrid: ${isImageGrid}`, item);
          return (
            <div
              key={idx}
              className="flex-shrink-0 w-[300px] snap-start rounded-lg"
              // style={{ minHeight: 200 }}
              onMouseEnter={() => item.showInfoTip && setShowInfo(groupIdx)}
              onMouseLeave={() => setShowInfo(null)}
            >
              {item.showInfoTip && showInfo === groupIdx && (
                <div className="absolute top-2 right-2 bg-gray-800 text-white text-xs px-2 py-1 rounded shadow-md z-10">
                  {item.collection.component_type === 'link' ? 'Add a link to redirect' : 'Add content to display'}
                </div>
              )}
              {isImageGrid ? (
                <ImageCard
                  filterType={item.layoutProps?.filter || "black"}
                  textAlign={item.layoutProps?.textAlignment || "left"}
                  aspectRatio={item.layoutProps?.aspectRatio || "16:9"}
                  boxStyle={item.isManual ? item.manualProps?.properties?.style || "solid" : "solid"}
                  Radius={item.isManual ? item.manualProps?.radius || "no-radius" : item.collection.props?.cardRadius || "md"}
                  imageUrl={item.collection.props?.image || item.collection.mediaUrl || item.collection.source_url || "/assets/default-image.jpg"}
                  title={item.collection.props?.title || "Untitled Image"}
                  caption={item.collection.props?.caption || ""}
                  imageHeight="full"
                  isManual={item.isManual}
                  imageEffect="zoom"
                  textColor={item.isManual ? item.manualProps?.properties?.textColor || "#000000" : "#FFFFFF"}
                  fontFamily={item.isManual ? item.manualProps?.properties?.font || "Montserrat" : "Montserrat"}
                  designStyle={designStyle}
                />
              ) : item.collection.component_type === "link" ? (
                <LinkCard
                  type={item.layoutProps?.cardType === "normal" ? "bordered" : (item.layoutProps?.cardType || "bordered")}
                  orientation={"vertical"}
                  textAlign={item.layoutProps?.textAlignment || "left"}
                  textColor={item.isManual ? item.manualProps?.properties?.textColor || "#000000" : "#FFFFFF"}
                  fontFamily={item.isManual ? item.manualProps?.properties?.font || "Montserrat" : "Montserrat"}
                  cardColor={item.isManual ? item.manualProps?.cardColor || '#ffffff' : (design?.link_block?.background || '#605BFF')}
                  boxStyle={item.isManual ? item.manualProps?.style || "solid" : "solid"}
                  cardRadius={item.isManual ? item.manualProps?.radius || "no-radius" : item.collection.props?.cardRadius || "md"}
                  href={ensureHttpsUrl(item.collection.props?.link) || "#"}
                  title={item.collection.props?.title || "Untitled Link"}
                  caption={item.collection.props?.caption || ""}
                  image={item.collection.props?.image || item.collection.mediaUrl || item.collection.source_url || ""}
                  isManual={item.isManual}
                  imageRadius={item.collection.layout_props?.imageRadius || "md"}

                  designStyle={designStyle}
                  cardHeight="250px"
                // source="USERPROFILECARLINK"
                />
              ) : (
                <ImageCard
                  filterType={item.layoutProps?.filter || "black"}
                  textAlign={item.layoutProps?.textAlignment || "left"}
                  aspectRatio={item.layoutProps?.aspectRatio || "16:9"}
                  boxStyle={item.isManual ? item.manualProps?.properties?.style || "solid" : "solid"}
                  Radius={item.isManual ? item.manualProps?.properties?.radius || "no-radius" : item.collection.layout_props?.cardRadius || "md"}
                  imageUrl={item.collection.props?.image || item.collection.mediaUrl || item.collection.source_url || "/assets/default-image.jpg"}
                  title={item.collection.props?.imageTitle || "Untitled Image"}
                  caption={item.collection.props?.caption || ""}
                  imageHeight="full"
                  isManual={item.isManual}
                  imageEffect="zoom"
                  textColor={item.isManual ? item.manualProps?.properties?.textColor || "#000000" : "#FFFFFF"}
                  fontFamily={item.isManual ? item.manualProps?.properties?.font || "Montserrat" : "Montserrat"}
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