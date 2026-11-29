import { CardField } from '../AdvancedCardDesigner';


    const useFieldResize = (
      cardFields: CardField[],
      setCardFields: React.Dispatch<React.SetStateAction<CardField[]>>
    ) => {
      const handleFieldResize = (fieldId: string, newWidth: number, newHeight: number) => {
        setCardFields(currentFields =>
          currentFields.map(f =>
            f.id === fieldId ? { ...f, width: newWidth, height: newHeight } : f
          )
        );
      };

      const renderField = (field: CardField) => {
        const style: React.CSSProperties = {
          position: 'absolute',
          left: `${field.x}px`,
          top: `${field.y}px`,
          width: `${field.width}px`,
          height: `${field.height}px`,
          border: selectedField?.id === field.id ? '2px solid blue' : '1px dashed gray',
          cursor: 'move',
          resize: 'both',
          overflow: 'auto'
        };

        const handleResize = (e: React.MouseEvent<HTMLDivElement>) => {
          const newWidth = e.currentTarget.clientWidth;
          const newHeight = e.currentTarget.clientHeight;
          handleFieldResize(field.id, newWidth, newHeight);
        };

        return (
          <div
            key={field.id}
            style={style}
            onMouseDown={(e) => handleFieldMove(e, field)}
            onMouseUp={handleResize}
          >
            {field.type === 'text' && (
              <input
                type="text"
                value={field.content || field.id}
                onChange={(e) => {
                  setCardFields(currentFields =>
                    currentFields.map(f =>
                      f.id === field.id
                        ? { ...f, content: e.target.value }
                        : f
                    )
                  );
                }}
                className="w-full h-full border-none outline-none bg-transparent text-center"
              />
            )}
            {field.type === 'image' && (
              <div className="w-full h-full border dashed flex items-center justify-center relative">
                {field.imageUrl ? (
                  <img src={field.imageUrl} alt="Uploaded" className="w-full h-full" />
                ) : (
                  <span className="text-gray-500">Upload Photo</span>
                )}
                <input
                  type="file"
                  accept="image/*"
                  className="absolute inset-0 opacity-0"
                  onChange={(e) => handleImageUpload(e, field.id)}
                />
                <div className="resize-handle" />
              </div>
            )}
            {field.type === 'barcode' && (
              <div className="w-full h-full border dashed flex items-center justify-center">
                <span className="text-gray-500">Barcode</span>
                <div className="resize-handle" />
              </div>
            )}
          </div>
        );
      };

      return { handleFieldResize, renderField };
    };

